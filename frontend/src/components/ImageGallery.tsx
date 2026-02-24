import { useState } from 'react';

interface ImageGalleryProps {
  images: string[];
  alt: string;
  personalizationSummary?: string;
}

export default function ImageGallery({ images, alt, personalizationSummary }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const dynamicAlt = personalizationSummary ? `${alt} — ${personalizationSummary}` : alt;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Main Image */}
      <div
        className="relative overflow-hidden bg-secondary aspect-square rounded-sm cursor-zoom-in"
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
        role="img"
        aria-label={dynamicAlt}
      >
        <img
          src={images[activeIndex]}
          alt={dynamicAlt}
          className={`w-full h-full object-cover transition-transform duration-200 ${
            zoomed ? 'scale-150' : 'scale-100'
          }`}
          style={zoomed ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` } : undefined}
        />
        {zoomed && (
          <div className="absolute bottom-3 right-3 bg-warm-white/80 text-charcoal text-xs font-body px-2 py-1 rounded">
            Zoom
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-16 h-16 rounded-sm overflow-hidden border-2 transition-colors ${
                i === activeIndex ? 'border-gold' : 'border-transparent hover:border-border-subtle'
              }`}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === activeIndex}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
