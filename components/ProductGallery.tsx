"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import type { Img } from "@/lib/shopify";
import Placeholder from "./Placeholder";

// Gallery: thumbnails, arrows, mobile swipe aur desktop hover-zoom.
// Active image bahar se control hoti hai (colour badalne pe us colour ki photo dikhe).
export default function ProductGallery({
  images,
  title,
  active,
  onActive,
}: {
  images: Img[];
  title: string;
  active: number;
  onActive: (i: number) => void;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => onActive((active + d + images.length) % images.length),
    [active, images.length, onActive]
  );

  if (images.length === 0) {
    return <Placeholder className="aspect-[3/4] w-full" />;
  }

  const current = images[Math.min(active, images.length - 1)];
  const many = images.length > 1;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ox", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--oy", `${((e.clientY - r.top) / r.height) * 100}%`);
  }

  const thumb = (img: Img, i: number) => (
    <button
      key={img.url}
      onClick={() => onActive(i)}
      aria-label={`View image ${i + 1} of ${images.length}`}
      aria-current={i === active}
      className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden border transition-all duration-500 md:w-full ${
        i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
      }`}
    >
      <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
    </button>
  );

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {many && (
        <>
          {/* Mobile: photo ke neeche horizontal strip */}
          <div className="no-scrollbar flex gap-3 overflow-x-auto md:hidden">
            {images.map(thumb)}
          </div>
          {/* Desktop: dayin taraf vertical strip, main photo ki height tak */}
          <div className="relative hidden w-20 shrink-0 md:block">
            <div className="no-scrollbar absolute inset-0 flex flex-col gap-3 overflow-y-auto">
              {images.map(thumb)}
            </div>
          </div>
        </>
      )}

      <div
        ref={frame}
        className="gold-frame group relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden bg-pearl"
        onMouseMove={onMove}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null || !many) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        tabIndex={many ? 0 : undefined}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        aria-label={many ? "Product photos. Use arrow keys to browse." : undefined}
      >
        <Image
          key={current.url}
          src={current.url}
          alt={current.altText ?? title}
          fill
          priority
          sizes="(min-width: 1024px) 40vw, (min-width: 768px) 45vw, 100vw"
          className="img-in object-cover transition-transform duration-[700ms] ease-out [@media(hover:hover)]:group-hover:scale-[1.7]"
          style={{ transformOrigin: "var(--ox, 50%) var(--oy, 50%)" }}
        />

        {many && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-emerald-deep opacity-100 transition-all duration-500 hover:bg-emerald-deep hover:text-ivory md:opacity-0 md:group-hover:opacity-100"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-emerald-deep opacity-100 transition-all duration-500 hover:bg-emerald-deep hover:text-ivory md:opacity-0 md:group-hover:opacity-100"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <span className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 bg-ivory/90 px-3 py-1 text-[10px] tracking-luxe text-emerald-deep">
              {Math.min(active, images.length - 1) + 1} / {images.length}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
