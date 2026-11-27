// Light deterrent against casual saving: blocks the right-click menu and
// drag-to-desktop on images and videos across the whole site.
// (Nothing on the web can fully stop copying; the 1400px size and the
// watermark on full-size images do most of the protecting.)
export default defineNuxtPlugin(() => {
  const isMedia = (el: EventTarget | null) =>
    el instanceof HTMLImageElement || el instanceof HTMLVideoElement;

  document.addEventListener("contextmenu", (e) => {
    if (isMedia(e.target)) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => {
    if (isMedia(e.target)) e.preventDefault();
  });
});
