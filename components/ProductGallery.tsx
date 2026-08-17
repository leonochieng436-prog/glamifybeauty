"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ image, name }: { image: string; name: string }) {
  const [zoomed, setZoomed] = useState(false);
  const thumbs = [image, image, image];

  return (
    <div>
      <button
        onClick={() => setZoomed((z) => !z)}
        className="relative w-full aspect-square rounded-xl3 overflow-hidden bg-haze block"
        aria-label="Toggle zoom"
      >
        <Image
          src={image}
          alt={name}
          fill
          className={`object-cover transition-transform duration-500 ${zoomed ? "scale-150" : "scale-100"}`}
        />
      </button>
      <div className="flex gap-3 mt-4">
        {thumbs.map((t, i) => (
          <div key={i} className="relative w-20 h-20 rounded-xl2 overflow-hidden bg-haze border border-black/5">
            <Image src={t} alt={`${name} thumbnail ${i + 1}`} fill sizes="80px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
