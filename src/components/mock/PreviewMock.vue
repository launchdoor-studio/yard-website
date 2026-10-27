<!-- Mirrors PreviewView in macos/Yard/Preview/FloatingPreviewController.swift. -->

<template>
  <div class="mock-preview" role="img" aria-label="Yard's floating preview: the capture above Edit, Copy, Save, Delete, and Dismiss buttons">
    <div class="mp-thumb"><slot><img class="mp-image" src="../../assets/mock/capture-photo.jpg" alt="" width="1600" height="900" /></slot></div>
    <div class="mp-actions" aria-hidden="true">
      <span class="mp-btn" data-target="edit"><svg viewBox="0 0 16 16"><path d="M3 13l.6-2.6L10.9 3.1a1.3 1.3 0 0 1 1.9 0l.1.1a1.3 1.3 0 0 1 0 1.9L5.6 12.4Z" /></svg>Edit</span>
      <span class="mp-btn"><svg viewBox="0 0 16 16"><rect x="5.5" y="5" width="7.5" height="9" rx="1.4" /><path d="M10.5 5V3.4A1.4 1.4 0 0 0 9.1 2H4.4A1.4 1.4 0 0 0 3 3.4v6.2A1.4 1.4 0 0 0 4.4 11h1.1" /></svg>Copy</span>
      <span class="mp-btn"><svg viewBox="0 0 16 16"><path d="M5.5 5.5H4A1.5 1.5 0 0 0 2.5 7v5.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 12 5.5h-1.5M8 1.5v8m0 0-2.5-2.5M8 9.5 10.5 7" /></svg>Save</span>
      <span class="mp-divider"></span>
      <span class="mp-icon"><svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.6a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9L12 4M6.6 6.5v5.5M9.4 6.5v5.5" /></svg></span>
      <span class="mp-icon"><svg viewBox="0 0 16 16"><path d="m4 4 8 8m0-8-8 8" /></svg></span>
    </div>
  </div>
</template>
