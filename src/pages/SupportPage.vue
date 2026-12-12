<script setup lang="ts">
import { personalPlan, purchase, release, teamPlan } from "../data/site";

const supportEmail = "hello@maskedsyntax.com";
</script>

<template>
  <section class="support-page page-width">
    <div class="availability-pill"><span class="status-dot"></span>{{ release.available ? "Available now" : "Coming soon" }}</div>
    <h1>Support for Yard.</h1>
    <p class="support-lede">Need help getting set up, found a bug, or have an idea? Email <a :href="`mailto:${supportEmail}`">{{ supportEmail }}</a> and you'll hear back directly.</p>

    <h2 class="support-section-title">Your first capture</h2>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg></div>
      <div>
        <h2>1. Allow Screen Recording</h2>
        <p>Move Yard to your Applications folder and open it. Yard needs one permission, Screen Recording, because that's how macOS lets an app read what's on screen. Captures are made on your Mac and never uploaded. When asked, open System Settings, go to Privacy &amp; Security, then Screen Recording, and turn Yard on. Then quit and reopen Yard.</p>
      </div>
    </div>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></svg></div>
      <div>
        <h2>2. Use the shortcuts</h2>
        <p>Yard uses the familiar screenshot keys by default:</p>
        <ul class="support-list">
          <li><kbd>⌘</kbd><kbd>⇧</kbd><kbd>4</kbd> capture an area</li>
          <li><kbd>⌘</kbd><kbd>⇧</kbd><kbd>5</kbd> capture a window</li>
          <li><kbd>⌘</kbd><kbd>⇧</kbd><kbd>3</kbd> capture the display under the pointer</li>
        </ul>
        <p>These are the same keys as Apple's built-in screenshot shortcuts, so turn Apple's off first. Open System Settings, go to Keyboard, click Keyboard Shortcuts, then choose Screenshots. You can also pick your own keys in Yard's Settings, or start a capture from the Yard icon in the menu bar.</p>
      </div>
    </div>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></svg></div>
      <div>
        <h2>3. Find your captures</h2>
        <p>Each capture opens in a floating preview in the corner of your screen. Copy it, drag it straight into another app, save it, or swipe it away. Nothing is written to your Desktop unless you save. Saved and auto-saved files go to your Desktop by default, and you can change the folder in Settings. Settings also lets each capture type skip the preview and copy to the clipboard or save automatically instead.</p>
      </div>
    </div>

    <h2 class="support-section-title">Nothing happens when I press the shortcut</h2>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5h.01" /></svg></div>
      <div>
        <ul class="support-list support-checks">
          <li><strong>Apple's screenshot tool opens instead.</strong> macOS's own shortcuts are still on and use the same keys. Turn them off in System Settings under Keyboard, Keyboard Shortcuts, Screenshots, or give Yard different keys.</li>
          <li><strong>Check for a shortcut conflict.</strong> In Yard's Settings, an orange warning icon next to a shortcut means another app or macOS already uses it. Hover it for details, then pick a different combination.</li>
          <li><strong>Check Screen Recording.</strong> Make sure Yard is switched on in System Settings, under Privacy &amp; Security, then Screen Recording. If it is but captures still fail or come back blank, switch it off and on again, then quit and reopen Yard.</li>
          <li><strong>Make sure Yard is running.</strong> Look for the Yard icon in the menu bar. If it's missing, open Yard from Applications.</li>
        </ul>
        <p>Still stuck? Email <a :href="`mailto:${supportEmail}`">{{ supportEmail }}</a> with your macOS version and what you're seeing.</p>
      </div>
    </div>

    <h2 id="copy-text" class="support-section-title">Copy Text misses lines</h2>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h8" /></svg></div>
      <div>
        <ul class="support-list support-checks">
          <li><strong>The first time takes longer.</strong> macOS prepares its text recognition the first time Yard runs, which can take a minute or two in the background. Copy Text works best once that's done.</li>
          <li><strong>Lines are missing, or you see an error mentioning CRImageReaderError.</strong> macOS occasionally keeps a faulty copy of its text recognition. Quit Yard, then in Finder choose Go, Go to Folder, enter <code>~/Library/Caches/com.maskedsyntax.yard</code>, and move the <code>com.apple.e5rt.e5bundlecache</code> folder to the Trash. Reopen Yard and give it a couple of minutes before copying text again.</li>
        </ul>
        <p>Still missing text? Email <a :href="`mailto:${supportEmail}`">{{ supportEmail }}</a> with a screenshot of what you tried to copy.</p>
      </div>
    </div>

    <h2 id="license" class="support-section-title">License keys</h2>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8m-3 3 2 2m-4 0 1.5 1.5" /></svg></div>
      <div>
        <ul class="support-list support-checks">
          <li><strong>Free trial.</strong> Yard works fully for {{ purchase.trialDays }} days from the first time you open it. The menu bar shows how many days are left. After that, captures open the License window until you activate a key.</li>
          <li><strong>Activate Yard.</strong> Open Yard's Settings, choose License, and paste the key from your purchase email.</li>
          <li><strong>Lost your key?</strong> Check your spam folder for the email from Dodo Payments, our checkout provider, or sign in to your <a :href="purchase.ordersUrl" rel="noopener">order history</a> with the email you bought with to see your key and invoice.</li>
          <li><strong>Moving to a new Mac?</strong> In Settings, License, click Deactivate This Mac on the old one first, then activate on the new one. Personal works on {{ personalPlan.macs }} Macs at a time and Team on {{ teamPlan.macs }}.</li>
          <li><strong>Old Mac gone?</strong> If you can't deactivate it any more, email us and we'll free its activation.</li>
        </ul>
        <p>Anything else about your purchase: email <a :href="`mailto:${supportEmail}`">{{ supportEmail }}</a>.</p>
      </div>
    </div>

    <h2 class="support-section-title">Requirements</h2>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V7a5 5 0 0 1 10 0v1M5 9h2v7H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2ZM19 9h-2v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2ZM17 16c0 2-1.5 3-4 3" /><circle cx="11.5" cy="19" r="1" /></svg></div>
      <div><h2>macOS 14 or later</h2><p>Runs on Apple silicon and Intel Macs. Yard works locally, requires no account, and never uploads screenshot content.</p></div>
    </div>
    <RouterLink class="support-back" to="/"><svg viewBox="0 0 20 20"><path d="M16 10H5m4-4-4 4 4 4" /></svg>Back to Yard</RouterLink>
  </section>
</template>
