export type Slide = { src: string; alt: string };

// Real work photos only. Use wide landscape images (about 1200x500) and describe
// each in the alt text. While a slide's src contains "placeholder" the carousel
// stays hidden, so the site never shows "coming soon" boxes.
export const GALLERY: Slide[] = [
  { src: "/placeholder-gallery.svg", alt: "Roadside service photo 1" },
  { src: "/placeholder-gallery.svg", alt: "Roadside service photo 2" },
  { src: "/placeholder-gallery.svg", alt: "Roadside service photo 3" },
];

export const realSlides = () => GALLERY.filter((s) => !s.src.includes("placeholder"));
