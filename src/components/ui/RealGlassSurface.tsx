import React, { useEffect, useId, useRef, useState } from 'react';

interface RealGlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  /** CSS border radius in px matching the rounded class */
  radius?: number;
  /** Thickness of the curved optical bevel rim in px */
  bevel?: number;
  /** Refraction displacement strength (higher = stronger optical edge bend) */
  refractionScale?: number;
  /** Dark smoked tint keeps WCAG AA contrast over bright and dark photography */
  tone?: 'dark' | 'adaptive';
  /** Crystal = ultra-clear optical lens; Acrylic = satin frosted acrylic slab with curved refractive rim */
  variant?: 'crystal' | 'acrylic';
}

/**
 * Generates an exact rounded-rectangle Signed Distance Field (SDF) normal map
 * for SVG <feDisplacementMap>, creating a crystal-clear center with physically
 * bent optical refraction along the curved glass bevel rim.
 */
function buildRoundedRectRefractionMap(
  width: number,
  height: number,
  radius: number,
  bevel: number
): string {
  if (typeof document === 'undefined' || width <= 0 || height <= 0) return '';

  // Keep canvas compact for fast GPU upload while preserving smooth bevel gradients
  const maxDim = 280;
  const scale = Math.min(1, maxDim / Math.max(width, height));
  const cw = Math.max(32, Math.round(width * scale));
  const ch = Math.max(24, Math.round(height * scale));
  const r = Math.min(radius * scale, Math.min(cw, ch) * 0.48);
  const b = Math.max(4, Math.min(bevel * scale, Math.min(cw, ch) * 0.32));

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(cw, ch);
  const data = img.data;

  const halfW = cw * 0.5;
  const halfH = ch * 0.5;
  const bx = Math.max(0, halfW - r);
  const by = Math.max(0, halfH - r);

  for (let y = 0; y < ch; y++) {
    const py = y + 0.5 - halfH;
    const ay = Math.abs(py);
    const qy = ay - by;

    for (let x = 0; x < cw; x++) {
      const px = x + 0.5 - halfW;
      const ax = Math.abs(px);
      const qx = ax - bx;

      const outX = Math.max(qx, 0);
      const outY = Math.max(qy, 0);
      const outside = Math.hypot(outX, outY);
      const inside = Math.min(Math.max(qx, qy), 0);
      const sdf = outside + inside - r;
      const distFromEdge = -sdf;

      let rByte = 128;
      let gByte = 128;

      if (distFromEdge >= 0 && distFromEdge < b) {
        let nx = 0;
        let ny = 0;

        if (qx > 0 && qy > 0) {
          const len = outside || 1;
          nx = Math.sign(px) * (qx / len);
          ny = Math.sign(py) * (qy / len);
        } else if (qx > qy) {
          nx = Math.sign(px);
        } else {
          ny = Math.sign(py);
        }

        // Smooth C1 transition from flat interior (t=0) to steep curved rim (t=1)
        const t = 1 - distFromEdge / b;
        const bend = Math.sin(t * Math.PI * 0.5) * Math.pow(t, 1.35);

        rByte = Math.max(0, Math.min(255, Math.round(128 - nx * bend * 127)));
        gByte = Math.max(0, Math.min(255, Math.round(128 - ny * bend * 127)));
      }

      const idx = (y * cw + x) * 4;
      data[idx] = rByte;
      data[idx + 1] = gByte;
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

export const RealGlassSurface: React.FC<RealGlassSurfaceProps> = ({
  children,
  className = '',
  contentClassName = '',
  radius = 16,
  bevel = 20,
  refractionScale = 28,
  tone = 'dark',
  variant = 'crystal',
}) => {
  const reactId = useId();
  const filterId = `real-glass-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapUrl, setMapUrl] = useState<string>('');
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [glint, setGlint] = useState<{ x: number; y: number; active: boolean }>({
    x: 24,
    y: 18,
    active: false,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateMap = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 16 || h < 16) return;
      setDims((prev) => {
        if (Math.abs(prev.w - w) < 4 && Math.abs(prev.h - h) < 4) return prev;
        return { w, h };
      });
    };

    updateMap();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateMap);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (dims.w === 0 || dims.h === 0) return;
    setMapUrl(buildRoundedRectRefractionMap(dims.w, dims.h, radius, bevel));
  }, [dims.w, dims.h, radius, bevel]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setGlint({ x, y, active: true });
  };

  const tintClass =
    variant === 'acrylic'
      ? tone === 'dark'
        ? 'bg-[#141210]/56 text-[#F6F4F0]'
        : 'bg-[#FBF9F5]/62 dark:bg-[#141210]/56 text-[#171412] dark:text-[#F6F4F0]'
      : tone === 'dark'
        ? 'bg-[#171412]/34 text-[#F6F4F0]'
        : 'bg-[#FBF9F5]/42 dark:bg-[#171412]/38 text-[#171412] dark:text-[#F6F4F0]';

  return (
    <>
      {/* Inline SVG Optical Refraction Filter (SDF Bevel Displacement Map) */}
      {mapUrl && (
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed w-0 h-0 overflow-hidden"
        >
          <defs>
            <filter
              id={filterId}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={mapUrl}
                x="0"
                y="0"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                result="sdfMap"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="sdfMap"
                scale={refractionScale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setGlint((prev) => ({ ...prev, active: false }))}
        style={
          {
            borderRadius: `${radius}px`,
            ...(mapUrl ? { '--glass-filter-url': `url(#${filterId})` } : {}),
          } as React.CSSProperties
        }
        className={`real-glass-shell real-glass-backdrop ${
          mapUrl ? 'is-refractive' : ''
        } ${variant === 'acrylic' ? 'is-acrylic' : ''} relative overflow-hidden ${tintClass} ${className}`}
      >
        {/* Layer 1: Fresnel Rim Refraction & Specular Caustic Glaze */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            borderRadius: `${radius}px`,
            background: glint.active
              ? `radial-gradient(220px circle at ${glint.x}% ${glint.y}%, rgba(255,255,255,0.24), rgba(255,255,255,0.04) 55%, transparent 75%), linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 36%, rgba(255,255,255,0) 64%, rgba(255,255,255,0.16) 100%)`
              : 'linear-gradient(135deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.03) 38%, rgba(255,255,255,0) 66%, rgba(255,255,255,0.14) 100%)',
            boxShadow:
              'inset 0 1.5px 1px rgba(255, 255, 255, 0.62), inset 0 -1.5px 2px rgba(255, 255, 255, 0.2), inset 1.5px 0 1.5px rgba(255, 255, 255, 0.34), inset -1.5px 0 1.5px rgba(255, 255, 255, 0.24)',
          }}
        />

        {/* Layer 2: Sharp Specular Rim Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            borderRadius: `${radius}px`,
            border: '1px solid rgba(255, 255, 255, 0.36)',
          }}
        />

        {/* Foreground Content */}
        <div className={`relative z-20 ${contentClassName}`}>{children}</div>
      </div>
    </>
  );
};
