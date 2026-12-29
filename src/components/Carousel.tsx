"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Slide } from "@/data/gallery";

// Swipeable scroll-snap carousel. No autoplay (keeps taps steady, saves data).
export default function Carousel({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(slides.length - 1, i));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: n * el.clientWidth, behavior: calm ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const arrow =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/80 text-2xl text-white";

  return (
    <section aria-roledescription="carousel" aria-label="Our work" className="relative">
      <div
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Photos"
        className="flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="w-full shrink-0 snap-center"
          >
            <Image
              src={s.src}
              alt={s.alt}
              width={1200}
              height={500}
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="aspect-[12/5] w-full object-cover"
            />
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button type="button" aria-label="Previous photo" onClick={() => goTo(index - 1)} className={`${arrow} left-2`}>
            ‹
          </button>
          <button type="button" aria-label="Next photo" onClick={() => goTo(index + 1)} className={`${arrow} right-2`}>
            ›
          </button>
          <div className="flex justify-center">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className="flex h-11 w-11 items-center justify-center"
              >
                <span
                  className={`h-3 w-3 rounded-full ${i === index ? "bg-slate-900" : "bg-slate-500"}`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
