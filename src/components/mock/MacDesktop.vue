<script setup lang="ts">
// A Mac desktop with a Finder window, sized in cqw so it scales as one screen.
// Its parent must set `container-type: inline-size`.
import wallpaper from "../../assets/mock/wallpaper.jpg";
import capturePhoto from "../../assets/mock/capture-photo.jpg";
const photos = import.meta.glob<string>("../../assets/mock/photo-*.jpg", { eager: true, import: "default" });
const thumbs = [capturePhoto, ...Object.keys(photos).sort().map((key) => photos[key]), wallpaper];
const files = thumbs.map((src, i) => ({ src, name: `IMG_${4816 + i * 3}.jpeg` }));

const favourites = [
  { label: "AirDrop", icon: "M8 13.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11Zm0-3a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" },
  { label: "Recents", icon: "M8 14A6 6 0 1 1 8 2a6 6 0 0 1 0 12ZM8 4.5V8l2.5 1.5" },
  { label: "Applications", icon: "M5 13 8 3l3 10M6.2 9.5h3.6" },
  { label: "Desktop", icon: "M2.5 3.5h11v7h-11ZM6 13.5h4M8 10.5v3" },
  { label: "Documents", icon: "M4 2h5l3 3v9H4ZM9 2v3h3" },
  { label: "Downloads", icon: "M8 14A6 6 0 1 1 8 2a6 6 0 0 1 0 12ZM8 5v5.5M5.5 8.5 8 11l2.5-2.5" },
  { label: "Pictures", icon: "M2.5 3.5h11v9h-11ZM2.5 10.5l3-3 3 3 2-2 2.5 2.5M10.5 6.2h.01", active: true },
];
</script>

<template>
  <div class="mac-desktop" aria-hidden="true" :style="{ backgroundImage: `url(${wallpaper})` }">
    <div class="cd-menubar">
      <strong>Finder</strong><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Window</span><span>Help</span>
      <i></i>
      <svg viewBox="0 0 16 16"><path d="M2 5.5V3.5a1.5 1.5 0 0 1 1.5-1.5h2M10.5 2h2A1.5 1.5 0 0 1 14 3.5v2M14 10.5v2a1.5 1.5 0 0 1-1.5 1.5h-2M5.5 14h-2A1.5 1.5 0 0 1 2 12.5v-2" /></svg>
      <svg viewBox="0 0 22 12"><rect x=".75" y=".75" width="18" height="10.5" rx="3" /><rect class="fill" x="2.5" y="2.5" width="12" height="7" rx="1.5" /><path d="M20.8 4.5v3" /></svg>
      <svg viewBox="0 0 16 16"><path d="M1.5 6.2a9.5 9.5 0 0 1 13 0M3.8 8.6a6.2 6.2 0 0 1 8.4 0M6.1 11a3 3 0 0 1 3.8 0" /></svg>
      <svg viewBox="0 0 16 16"><circle cx="6.5" cy="6.5" r="4" /><path d="m9.5 9.5 4 4" /></svg>
      <span>Mon 26 Oct 9:41</span>
    </div>

    <div class="cd-window">
      <aside class="cd-sidebar">
        <span class="me-lights"><i></i><i></i><i></i></span>
        <small>Favourites</small>
        <span v-for="item in favourites" :key="item.label" :class="['cd-place', { on: item.active }]"><svg viewBox="0 0 16 16"><path :d="item.icon" /></svg>{{ item.label }}</span>
        <small>Locations</small>
        <span class="cd-place"><svg viewBox="0 0 16 16"><path d="M4.5 12.5a3 3 0 0 1-.3-6A4 4 0 0 1 12 6a3.2 3.2 0 0 1 .3 6.5Z" /></svg>iCloud Drive</span>
      </aside>
      <div class="cd-main">
        <div class="cd-toolbar">
          <svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg><svg class="dim" viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg>
          <strong>Pictures</strong><i></i>
          <svg viewBox="0 0 16 16"><path d="M2.5 2.5h4v4h-4ZM9.5 2.5h4v4h-4ZM2.5 9.5h4v4h-4ZM9.5 9.5h4v4h-4Z" /></svg>
          <svg viewBox="0 0 16 16"><path d="M5 6H3.5v8h9V6H11M8 1.5V10M5.5 4 8 1.5 10.5 4" /></svg>
          <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3.5 3.5" /></svg>
        </div>
        <div class="cd-files">
          <span v-for="file in files" :key="file.name"><img :src="file.src" alt="" /><small>{{ file.name }}</small></span>
        </div>
      </div>
    </div>

  </div>
</template>
