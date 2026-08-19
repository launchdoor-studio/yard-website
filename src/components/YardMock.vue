<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

/**
 * A hand-built recreation of Yard's chrome. Colors are the app's own Cursor
 * Dark tokens (src/theme/themes/cursor.ts), so the mock stays accurate without
 * anyone having to re-shoot a screenshot each release.
 */

const typed = ref("");
const target = "refactor the auth middleware and add tests";
let timer: number | undefined;

onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typed.value = target;
    return;
  }
  let i = 0;
  timer = window.setInterval(() => {
    i += 1;
    typed.value = target.slice(0, i);
    if (i >= target.length && timer) window.clearInterval(timer);
  }, 55);
});

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer);
});

const tabs = [
  { name: "eirafocus", panes: 1, active: false },
  { name: "cambium", panes: 1, active: false },
  { name: "patterns", panes: 2, active: false },
  { name: "yard", panes: 2, active: true },
];
</script>

<template>
  <div class="mock" role="img" aria-label="The Yard app: four project tabs and two side-by-side terminal panes running coding agents.">
    <!-- Title bar with tab strip -->
    <div class="mock__bar">
      <div class="mock__lights" aria-hidden="true">
        <span style="background:#ff5f57"></span>
        <span style="background:#febc2e"></span>
        <span style="background:#28c840"></span>
      </div>
      <div class="mock__tabs">
        <div v-for="tab in tabs" :key="tab.name" class="mock__tab" :class="{ 'is-active': tab.active }">
          <span class="mock__tab-name">{{ tab.name }}</span>
          <span class="mock__tab-count">{{ tab.panes }}</span>
        </div>
      </div>
      <div class="mock__bar-right" aria-hidden="true">
        <span class="mock__plus">+</span>
        <span class="mock__settings">Settings</span>
      </div>
    </div>

    <!-- Two panes, split side by side -->
    <div class="mock__panes">
      <div class="mock__pane">
        <div class="mock__pane-head">
          <span class="mock__dot mock__dot--run" aria-hidden="true"></span>
          <span>claude</span>
          <span class="mock__cwd">~/yard</span>
        </div>
        <div class="mock__body">
          <p><span class="c-cyan">andromeda</span> :: <span class="c-amber">~/yard</span> » claude</p>
          <p class="mock__spacer"></p>
          <div class="mock__box">
            <p><span class="c-amber">✻</span> Claude Code <span class="c-dim">v2.1.0</span></p>
            <p class="c-dim">model: sonnet · cwd: ~/yard</p>
          </div>
          <p class="mock__spacer"></p>
          <p class="c-green">● Updated src/terminal/links.ts</p>
          <p class="c-green">● Added 3 tests to input.test.ts</p>
          <p class="c-dim">  running vitest…</p>
          <p class="mock__spacer"></p>
          <div class="mock__prompt">
            <span class="c-dim">&gt;</span>
            <span>{{ typed }}</span><span class="caret">▋</span>
          </div>
        </div>
      </div>

      <div class="mock__divider" aria-hidden="true"></div>

      <div class="mock__pane">
        <div class="mock__pane-head">
          <span class="mock__dot mock__dot--wait" aria-hidden="true"></span>
          <span>codex</span>
          <span class="mock__cwd">~/yard</span>
        </div>
        <div class="mock__body">
          <p><span class="c-cyan">andromeda</span> :: <span class="c-amber">~/yard</span> » codex</p>
          <p class="mock__spacer"></p>
          <div class="mock__box">
            <p><span class="c-dim">&gt;_</span> OpenAI Codex</p>
            <p class="c-dim">directory: ~/yard</p>
          </div>
          <p class="mock__spacer"></p>
          <p class="c-dim">  reading src-tauri/src/terminal.rs</p>
          <p class="c-dim">  reading src/domain/operations.ts</p>
          <p class="mock__spacer"></p>
          <p><span class="c-amber">?</span> Apply patch to terminal.rs?</p>
          <p class="c-dim">  [y] yes  [n] no  [d] diff</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Cursor Dark, the app's default theme. */
.mock {
  --m-bg: #141414;
  --m-raised: #181818;
  --m-line: #242424;
  --m-hover: #232323;
  --m-text: #f0f0f0;
  --m-subtle: #b7b7b7;
  --m-muted: #989898;
  --m-cyan: #88c0d0;
  --m-amber: #f1b467;
  --m-green: #3fa266;

  background: var(--m-bg);
  border: 1px solid var(--m-line);
  border-radius: 12px;
  box-shadow: var(--shadow);
  overflow: hidden;
  font-family: "SF Mono", ui-monospace, Menlo, Monaco, monospace;
  font-size: 12px;
  line-height: 1.55;
  color: var(--m-text);
  container-type: inline-size;
}

.mock__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: var(--m-bg);
  border-bottom: 1px solid var(--m-line);
}

.mock__lights {
  display: flex;
  gap: 6px;
  flex: none;
}
.mock__lights span {
  width: 11px;
  height: 11px;
  border-radius: 999px;
}

.mock__tabs {
  display: flex;
  gap: 4px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.mock__tab {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 0;
  flex: 1 1 0;
  padding: 4px 9px;
  border-radius: 6px;
  border: 1px solid transparent;
  color: var(--m-subtle);
}
.mock__tab.is-active {
  background: var(--m-raised);
  border-color: var(--m-line);
  color: var(--m-text);
}
.mock__tab-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mock__tab-count {
  color: var(--m-muted);
  font-size: 10px;
  flex: none;
}

.mock__bar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--m-muted);
  flex: none;
}
.mock__plus { font-size: 14px; }

.mock__panes {
  display: flex;
  height: 340px;
}
.mock__divider {
  width: 1px;
  background: var(--m-line);
  flex: none;
}
.mock__pane {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: var(--m-raised);
}

.mock__pane-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  color: var(--m-muted);
  border-bottom: 1px solid var(--m-line);
  font-size: 11px;
}
.mock__cwd {
  margin-left: auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mock__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex: none;
}
.mock__dot--run { background: var(--m-green); }
.mock__dot--wait { background: var(--m-amber); }

.mock__body {
  padding: 10px 12px;
  overflow: hidden;
  flex: 1;
}
.mock__body p {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mock__spacer { height: 0.7em; }

.mock__box {
  border: 1px solid var(--m-line);
  border-radius: 6px;
  padding: 7px 10px;
}

.mock__prompt {
  background: #1f1f1f;
  border-radius: 4px;
  padding: 5px 8px;
  white-space: nowrap;
  overflow: hidden;
  display: flex;
  gap: 7px;
}

.c-cyan { color: var(--m-cyan); }
.c-amber { color: var(--m-amber); }
.c-green { color: var(--m-green); }
.c-dim { color: var(--m-muted); }

/* Below roughly a tablet the second pane would be unreadable, so stack to one. */
@container (max-width: 620px) {
  .mock { font-size: 10.5px; }
  .mock__panes { height: 280px; }
  .mock__divider,
  .mock__pane:last-child { display: none; }
  .mock__tab:not(.is-active) { display: none; }
  .mock__settings { display: none; }
}
</style>
