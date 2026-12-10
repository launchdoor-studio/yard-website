/**
 * Renders the Yard 1.2 social cut (social.html) frame by frame in Chrome, synthesises its sound
 * track from the cues in src/components/social/timeline.ts, and encodes an MP4 per format.
 *   node scripts/record-social.mjs            # tall (1080×1350) and wide (1920×1080)
 *   node scripts/record-social.mjs tall       # one format
 *   FRAMES=0,4.1,9.3 node scripts/record-social.mjs tall   # stills only, for checking
 * Output: ../yard-redact-recent-<w>x<h>.mp4 (repo root, next to the launch cuts). Needs ffmpeg and
 * Chrome; Node 23.6+ (imports the .ts timeline directly).
 */
import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import { BEAT, CUES, DURATION, FORMATS, FPS } from "../src/components/social/timeline.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "..");
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const formats = process.argv.slice(2).length ? process.argv.slice(2) : ["tall", "wide"];
const stills = process.env.FRAMES?.split(",").map(Number);

// ---------------------------------------------------------------------------------------------
// Sound: everything is synthesised, so there is nothing to license.
const SR = 48000;
function soundTrack() {
  const n = Math.ceil(DURATION * SR);
  const out = new Float32Array(n);
  let seed = 7;
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const add = (at, len, fn) => {
    const s0 = Math.round(at * SR);
    for (let i = 0; i < len * SR && s0 + i < n; i++) if (s0 + i >= 0) out[s0 + i] += fn(i / SR);
  };
  const lowpass = (fc) => { let y = 0; const a = 1 - Math.exp((-2 * Math.PI * fc) / SR); return (x) => (y += a * (x - y)); };
  const sine = (f) => { let ph = 0; return (hz = f) => Math.sin((ph += (2 * Math.PI * hz) / SR)); };

  const kick = (at, amp) => { const o = sine(); add(at, 0.35, (t) => o(mix(150, 48, Math.min(1, t / 0.09))) * Math.exp(-t / 0.11) * amp); };
  const hat = (at, amp) => { const lp = lowpass(7000); add(at, 0.05, (t) => { const x = noise(); return (x - lp(x)) * Math.exp(-t / 0.012) * amp; }); };
  const S = {
    alert: (at) => { const a = sine(1320), b = sine(1980); add(at, 0.16, (t) => (a() * 0.6 + b() * 0.3) * Math.exp(-t / 0.05) * 0.22); },
    click: (at) => { const lp = lowpass(5000); const o = sine(2600); add(at, 0.03, (t) => (lp(noise()) * 0.7 + o() * 0.3) * Math.exp(-t / 0.006) * 0.4); },
    key: (at) => { const lp = lowpass(2500); const o = sine(190); add(at, 0.08, (t) => (lp(noise()) * Math.exp(-t / 0.01) * 0.5 + o() * Math.exp(-t / 0.03) * 0.4) * 0.8); },
    slam: (at) => {
      const o = sine(), lp = lowpass(900);
      add(at, 0.7, (t) => o(mix(120, 42, Math.min(1, t / 0.25))) * Math.exp(-t / 0.22) * 0.95 + lp(noise()) * Math.exp(-t / 0.05) * 0.6);
    },
    crunch: (at) => { let ph = 0; const f = 180 + Math.abs(noise()) * 260; add(at, 0.07, (t) => { ph += f / SR; return (ph % 1 < 0.5 ? 1 : -1) * Math.exp(-t / 0.018) * 0.16; }); },
    swell: (at) => { const lp = lowpass(1400); add(at, 0.6, (t) => lp(noise()) * Math.sin(Math.PI * Math.min(1, t / 0.6)) ** 2 * 0.35); },
    chime: (at) => { const a = sine(1046.5), b = sine(1568), c = sine(2093); add(at, 0.9, (t) => (a() * 0.5 + b() * 0.35 + c() * 0.15) * Math.exp(-t / 0.28) * 0.22); },
    pop: (at) => { const o = sine(); add(at, 0.09, (t) => o(mix(520, 980, t / 0.09)) * Math.exp(-t / 0.03) * 0.3); },
    swipe: (at) => whoosh(at, 0.3, 0.22),
    whoosh: (at) => whoosh(at - 0.18, 0.45, 0.3),
    "whoosh-short": (at) => whoosh(at - 0.08, 0.28, 0.18),
    impact: (at) => {
      S.slam(at);
      // A held major chord under the end card.
      [220, 277.18, 329.63, 440].forEach((f, i) => { const o = sine(f * 1.001 ** i); add(at, DURATION - at, (t) => o() * Math.min(1, t / 0.4) * Math.exp(-t / 3.2) * 0.07); });
    },
  };
  function whoosh(at, len, amp) {
    let y = 0;
    add(at, len, (t) => {
      const k = t / len;
      const a = 1 - Math.exp((-2 * Math.PI * mix(300, 4000, Math.sin(Math.PI * k))) / SR);
      y += a * (noise() - y);
      return y * Math.sin(Math.PI * k) ** 2 * amp;
    });
  }
  // ---- Music bed: 120 BPM, Am – F – C – G, one chord per bar (2 s) from the drop at BEAT.from.
  // The hook is a filtered pad rising into the drop; the end card resolves on C major.
  const bed = new Float32Array(n), duck = new Float32Array(n).fill(1);
  const put = (buf, at, len, fn) => {
    const s0 = Math.round(at * SR);
    for (let i = 0; i < len * SR && s0 + i < n; i++) if (s0 + i >= 0) buf[s0 + i] += fn(i / SR);
  };
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const saw = (f) => { let ph = Math.abs(noise()); return () => ((ph = (ph + f / SR) % 1) * 2 - 1); };
  const bar = BEAT.every * 4;
  const chords = [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]]; // Am F C G
  const roots = [45, 41, 48, 43];
  const end = BEAT.to, resolve = 13.95;

  // Pad: three detuned saws per note through a lowpass that opens over the hook.
  const pad = (at, len, notes, cutoff, amp, attack = 0.15) => {
    notes.forEach((m) => [0.997, 1, 1.004].forEach((d) => {
      const o = saw(hz(m) * d); let y = 0;
      put(bed, at, len, (t) => {
        const fc = typeof cutoff === "function" ? cutoff(t) : cutoff;
        y += (1 - Math.exp((-2 * Math.PI * fc) / SR)) * (o() - y);
        const env = Math.min(1, t / attack) * Math.min(1, (len - t) / 0.12);
        return y * env * amp;
      });
    }));
  };
  pad(0, BEAT.from, chords[0], (t) => mix(250, 2600, (t / BEAT.from) ** 2), 0.05, 0.05);
  // Riser into the drop.
  { const lp = lowpass(1); let y = 0; put(bed, 0.6, BEAT.from - 0.6, (t) => { const k = t / (BEAT.from - 0.6); y += (1 - Math.exp((-2 * Math.PI * mix(400, 9000, k)) / SR)) * (noise() - y); return y * k ** 2 * 0.22; }); void lp; }
  for (let at = BEAT.from, b = 0; at < end - 0.01; at += bar, b++) {
    const len = Math.min(bar, end - at), c = b % 4;
    pad(at, len, chords[c], 1500, 0.035);
    // Bass: eighth notes on the root, sub sine plus a little saw.
    for (let e = 0; e < len / (BEAT.every / 2) - 0.01; e++) {
      const o = sine(hz(roots[c] - 12)), s = saw(hz(roots[c])); let y = 0;
      put(bed, at + e * BEAT.every / 2, BEAT.every / 2, (t) => {
        y += (1 - Math.exp((-2 * Math.PI * 600) / SR)) * (s() - y);
        return (o() * 0.6 + y * 0.35) * Math.exp(-t / 0.18) * Math.min(1, t / 0.004) * 0.32;
      });
    }
    // Arp: sixteenths through the chord over two octaves.
    const notes = [...chords[c], ...chords[c].map((m) => m + 12)].map((m) => m + 12);
    const order = [0, 1, 2, 3, 4, 5, 4, 3, 1, 2, 3, 4, 5, 4, 2, 3];
    for (let s = 0; s < len / (BEAT.every / 4) - 0.01; s++) {
      const o = saw(hz(notes[order[s % 16]])), q = sine(hz(notes[order[s % 16]]) * 2); let y = 0;
      put(bed, at + s * BEAT.every / 4, 0.22, (t) => {
        y += (1 - Math.exp((-2 * Math.PI * 3200) / SR)) * (o() - y);
        return (y * 0.8 + q() * 0.2) * Math.exp(-t / 0.07) * 0.06 * (s % 4 === 0 ? 1.25 : 1);
      });
    }
  }
  // Drums: kick on the beat, clap on 2 and 4, hats on the off-beats; a fill into the end card.
  for (let at = BEAT.from, i = 0; at < end - 0.01; at += BEAT.every, i++) {
    kick(at, 0.5);
    const k0 = Math.round(at * SR);
    for (let j = 0; j < 0.25 * SR && k0 + j < n; j++) duck[k0 + j] = Math.min(duck[k0 + j], 1 - 0.55 * Math.exp(-j / SR / 0.09));
    hat(at + BEAT.every / 2, 0.09);
    if (i % 2 === 1) {
      const bp = lowpass(3000), hp = lowpass(900);
      add(at, 0.18, (t) => { const x = bp(noise()); return (x - hp(x)) * Math.exp(-t / 0.05) * 0.55 + Math.sin(2 * Math.PI * 200 * t) * Math.exp(-t / 0.03) * 0.15; });
    }
  }
  for (let i = 0; i < 4; i++) { const a = end - 0.5 + i * 0.125; const hp = lowpass(1200); add(a, 0.1, (t) => { const x = noise(); return (x - hp(x)) * Math.exp(-t / 0.03) * 0.25 * (0.6 + i * 0.15); }); }
  // End card: C major, opening up, with a slow arp, fading out.
  pad(resolve, DURATION - resolve, [48, 55, 60, 64, 67], (t) => mix(900, 3000, Math.min(1, t / 1.5)), 0.04, 0.3);
  { const o = sine(hz(36)); put(bed, resolve, DURATION - resolve, (t) => o() * Math.exp(-t / 1.6) * 0.35); }
  [72, 76, 79, 84, 79, 76, 72, 76, 79, 84, 88, 84].forEach((m, i) => {
    const o = sine(hz(m)), q = sine(hz(m) * 3);
    put(bed, resolve + 0.25 + i * 0.25, 0.6, (t) => (o() * 0.8 + q() * 0.08) * Math.exp(-t / 0.18) * 0.07 * Math.exp(-i / 10));
  });
  // Under the redaction slam the bed dips so the hit lands.
  const slamAt = CUES.find(([, s]) => s === "slam")[0];
  for (let i = Math.round(slamAt * SR), j = 0; j < 0.4 * SR; i++, j++) duck[i] = Math.min(duck[i], 1 - 0.6 * Math.exp(-j / SR / 0.15));
  for (let i = 0; i < n; i++) out[i] += bed[i] * duck[i];

  for (const [at, name] of CUES) S[name](at);

  // Soft clip, fade the tail, normalise to -1 dBFS.
  let peak = 0;
  for (let i = 0; i < n; i++) { out[i] = Math.tanh(out[i] * 1.2); peak = Math.max(peak, Math.abs(out[i])); }
  const gain = 0.89 / (peak || 1), tail = 0.6 * SR;
  const pcm = Buffer.alloc(44 + n * 2);
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + n * 2, 4); pcm.write("WAVEfmt ", 8);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22); pcm.writeUInt32LE(SR, 24);
  pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const fade = Math.min(1, (n - i) / tail);
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, out[i] * gain * fade)) * 32767), 44 + i * 2);
  }
  return pcm;
}
function mix(a, b, k) { return a + (b - a) * k; }

// ---------------------------------------------------------------------------------------------
// AUDIO_ONLY=1 swaps a fresh sound track into the already-rendered MP4s (no frames re-rendered).
// SOUND=path.wav writes the sound track there too, for listening on its own.
if (process.env.SOUND) await writeFile(process.env.SOUND, soundTrack());
if (process.env.AUDIO_ONLY) {
  const tmp = await mkdtemp(join(tmpdir(), "yard-social-audio-"));
  const wav = join(tmp, "sound.wav");
  await writeFile(wav, soundTrack());
  for (const format of formats) {
    const { width, height } = FORMATS[format];
    const file = join(outDir, `yard-redact-recent-${width}x${height}.mp4`), next = join(tmp, "next.mp4");
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", next]);
    execFileSync("mv", [next, file]);
    console.log(`new sound track in ${file}`);
  }
  await rm(tmp, { recursive: true });
  process.exit(0);
}

const server = await createServer({ root, logLevel: "error", server: { port: 5189, strictPort: true } });
await server.listen();
const browser = await chromium.launch({ executablePath: chrome });
const work = await mkdtemp(join(tmpdir(), "yard-social-"));
const audio = join(work, "sound.wav");
await writeFile(audio, soundTrack());

try {
  for (const format of formats) {
    const { width, height } = FORMATS[format];
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto(`http://localhost:5189/social.html?format=${format}&t=0`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const name = `yard-redact-recent-${width}x${height}`;

    if (stills) {
      for (const s of stills) {
        await page.evaluate((t) => window.seekReel(t), s);
        await page.screenshot({ path: join(process.env.STILLS_DIR ?? outDir, `${name}-t${s}.png`) });
      }
      console.log(`stills written for ${format}`);
      await page.close();
      continue;
    }

    const frames = join(work, format);
    execFileSync("mkdir", ["-p", frames]);
    const total = Math.round(DURATION * FPS);
    for (let i = 0; i < total; i++) {
      await page.evaluate((t) => window.seekReel(t), i / FPS);
      await page.screenshot({ path: join(frames, `${String(i).padStart(5, "0")}.png`) });
      if (i % 120 === 0) console.log(`${format}: frame ${i}/${total}`);
    }
    await page.close();
    execFileSync("ffmpeg", [
      "-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(frames, "%05d.png"), "-i", audio,
      "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-profile:v", "high",
      "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", join(outDir, `${name}.mp4`),
    ]);
    console.log(`wrote ${name}.mp4`);
  }
} finally {
  await browser.close();
  await server.close();
  await rm(work, { recursive: true });
}
