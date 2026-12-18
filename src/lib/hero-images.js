// Hero image sets for the server render, plus the slab texture the scroll transition loads.
// Desktop is the full 16:9 frame; phones in portrait get their own crop of the same photo.
// The island cut-out is the same photo's pixels (with alpha), cropped to the island's box.

const ALT = {
  slate: 'Kitchen with slate-green cabinetry, brushed brass pendants and a grey veined marble waterfall island',
}

export function photoPicture(f, { eager = false } = {}) {
  const p = `/img/hero-${f}`
  return `<picture>
<source media="(orientation: portrait)" type="image/avif" srcset="${p}-m720.avif 720w, ${p}-m1080.avif 1080w" sizes="100vw" width="1080" height="1836">
<source media="(orientation: portrait)" type="image/webp" srcset="${p}-m720.webp 720w, ${p}-m1080.webp 1080w" sizes="100vw" width="1080" height="1836">
<source type="image/avif" srcset="${p}-1280.avif 1280w, ${p}-1920.avif 1920w, ${p}-2560.avif 2560w" sizes="100vw">
<source type="image/webp" srcset="${p}-1280.webp 1280w, ${p}-1920.webp 1920w" sizes="100vw">
<img src="${p}-1920.webp" alt="${ALT[f]}" width="2560" height="1440" decoding="async" ${eager ? 'fetchpriority="high"' : ''}>
</picture>`
}

export function islandPicture(f, { eager = false } = {}) {
  const p = `/img/island-${f}`
  return `<picture>
<source media="(orientation: portrait)" type="image/avif" srcset="${p}-m720.avif 575w, ${p}-m1080.avif 863w" sizes="80vw" width="863" height="802">
<source media="(orientation: portrait)" type="image/webp" srcset="${p}-m720.webp 575w, ${p}-m1080.webp 863w" sizes="80vw" width="863" height="802">
<source type="image/avif" srcset="${p}-1280.avif 821w, ${p}-1920.avif 1231w, ${p}-2560.avif 1641w" sizes="64vw">
<source type="image/webp" srcset="${p}-1280.webp 821w, ${p}-1920.webp 1231w" sizes="64vw">
<img src="${p}-1920.webp" alt="" width="1231" height="472" decoding="async" ${eager ? 'fetchpriority="high"' : ''}>
</picture>`
}

export const slabSrcset = (f) => `/img/slab-${f}-900.avif 900w, /img/slab-${f}-1800.avif 1800w`
