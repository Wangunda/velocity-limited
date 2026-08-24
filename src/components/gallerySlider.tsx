import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState, useEffect } from "react";

const GallerySlider = () => {
  // ✅ Update these paths to match your /public/gallery files
  const images = useMemo(
    () => [
      { src: "/gallery/01.jpeg", alt: "Velocity project gallery image 1" },
      { src: "/gallery/02.jpeg", alt: "Velocity project gallery image 2" },
      { src: "/gallery/03.jpeg", alt: "Velocity project gallery image 3" },
      { src: "/gallery/04.jpeg", alt: "Velocity project gallery image 4" },
      { src: "/gallery/05.jpeg", alt: "Velocity project gallery image 5" },
      { src: "/gallery/06.jpeg", alt: "Velocity project gallery image 6" },
      { src: "/gallery/07.jpeg", alt: "Velocity project gallery image 7" },
        { src: "/gallery/08.jpeg", alt: "Velocity project gallery image 8" },
        { src: "/gallery/09.jpeg", alt: "Velocity project gallery image 9" },
        { src: "/gallery/10.jpeg", alt: "Velocity project gallery image 10" },
        { src: "/gallery/11.jpeg", alt: "Velocity project gallery image 11" },
        { src: "/gallery/12.jpeg", alt: "Velocity project gallery image 12" },
        { src: "/gallery/13.jpeg", alt: "Velocity project gallery image 13" },
        { src: "/gallery/14.jpeg", alt: "Velocity project gallery image 14" },
        { src: "/gallery/15.jpeg", alt: "Velocity project gallery image 15" },
        { src: "/gallery/16.jpeg", alt: "Velocity project gallery image 16" },
        { src: "/gallery/17.jpeg", alt: "Velocity project gallery image 17" },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);
  const next = () => setActive((i) => (i + 1) % images.length);

  // ✅ Autoplay (pauses on hover)
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => next(), 4500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, active]);

  return (
    <div
      className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
        <img
          src={images[active].src}
          alt={images[active].alt}
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />

        {/* soft overlay for controls readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

        {/* Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground rounded-full p-2 border border-border shadow"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground rounded-full p-2 border border-border shadow"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide count */}
        <div className="absolute bottom-3 right-3 text-xs bg-background/80 border border-border rounded-full px-3 py-1 text-foreground">
          {active + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="p-4">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(idx)}
              className={`relative flex-shrink-0 rounded-lg overflow-hidden border transition
                ${idx === active ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/60"}`}
              aria-label={`View image ${idx + 1}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-16 w-24 object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-2">
          Tip: Hover to pause the slideshow. Use arrows to navigate.
        </p>
      </div>
    </div>
  );
};
export default GallerySlider;