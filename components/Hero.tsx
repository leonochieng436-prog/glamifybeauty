"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

// Four images: two local, two remote (Unsplash)
const sliderImages = [
  "/images/cosrx1.png",
  "/images/front1.png",
  "/images/theordinary1.png",
  "/images/cosrx.png",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const length = sliderImages.length;

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % length), 4500);
    return () => clearInterval(id);
  }, [length]);

  function prev() {
    setIndex((i) => (i - 1 + length) % length);
  }
  function next() {
    setIndex((i) => (i + 1) % length);
  }

  return (
    <section className="relative h-[60vh] min-h-[320px] md:min-h-[420px] overflow-hidden">
      <div className="relative w-full h-full overflow-hidden">
        {sliderImages.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${i === index ? "translate-x-0 opacity-100" : i < index ? "-translate-x-full opacity-0" : "translate-x-full opacity-0"}`}
          >
            <Image src={src} alt={`slide-${i}`} fill className="object-cover object-center" sizes="100vw" priority={i === index} />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        ))}

            <button
          aria-label="Previous"
          onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 grid place-items-center hover:bg-white/30 z-30"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          aria-label="Next"
          onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 grid place-items-center hover:bg-white/30 z-30"
        >
          <ChevronRight size={20} />
        </button>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex items-center gap-2 z-30">
          {sliderImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
