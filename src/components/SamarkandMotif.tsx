import React from 'react';

/**
 * Rich architectural Samarkand glazed-tile frieze strip with lapis & gold hairline trim.
 */
export const SamarkandTopTrim: React.FC = () => (
  <div className="w-full" aria-hidden="true">
    <div
      className="h-2.5 w-full bg-cover bg-center"
      style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
    />
    <div className="h-[2px] w-full bg-gradient-to-r from-[#0A2E4A] via-[#C9A24B] to-[#0E8A91]" />
  </div>
);

/**
 * Authentic 8-pointed Samarkand Majolica Star medallion inspired by Shah-i-Zinda & Registan ceramic tiles:
 * deep lapis cobalt outer star, luminous turquoise & emerald inner petals, warm sandstone-gold center.
 */
export const SamarkandMajolicaStar: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    {/* Outer 8-pointed cobalt lapis star (two overlapping squares) */}
    <rect
      x="8"
      y="8"
      width="24"
      height="24"
      fill="#124E78"
      stroke="#0A2E4A"
      strokeWidth="1.2"
    />
    <rect
      x="8"
      y="8"
      width="24"
      height="24"
      transform="rotate(45 20 20)"
      fill="#124E78"
      stroke="#0A2E4A"
      strokeWidth="1.2"
    />
    {/* Inner turquoise octagonal rosette */}
    <rect
      x="12"
      y="12"
      width="16"
      height="16"
      transform="rotate(22.5 20 20)"
      fill="#0E8A91"
      stroke="#FFFFFF"
      strokeWidth="0.9"
    />
    {/* Emerald floral diamond */}
    <rect
      x="14.5"
      y="14.5"
      width="11"
      height="11"
      transform="rotate(45 20 20)"
      fill="#14735D"
      stroke="#EBF7F8"
      strokeWidth="0.8"
    />
    {/* Warm ceramic glazed gold center */}
    <circle cx="20" cy="20" r="3.6" fill="#C9A24B" stroke="#FFFFFF" strokeWidth="0.9" />
    <circle cx="20" cy="20" r="1.3" fill="#0A2E4A" />
  </svg>
);

/**
 * Full-width ornamental Uzbek geometric divider with central Majolica Star & twin turquoise diamonds.
 */
export const SamarkandDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B9D2DC] to-[#0E8A91]/70" />
    <span className="h-2 w-2 rotate-45 border border-[#0E8A91] bg-[#EBF7F8]" />
    <SamarkandMajolicaStar size={30} />
    <span className="h-2 w-2 rotate-45 border border-[#0E8A91] bg-[#EBF7F8]" />
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B9D2DC] to-[#0E8A91]/70" />
  </div>
);

/**
 * Architectural Samarkand mosaic frieze band with double lapis-gold framing.
 */
export const SamarkandPatternBand: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative overflow-hidden rounded-xl border border-[#124E78]/25 bg-white p-1 tile-shadow-sm ${className}`}
    aria-hidden="true"
  >
    <div
      className="h-4 w-full rounded-lg bg-cover bg-center"
      style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
    />
  </div>
);

/**
 * Delicate corner geometric Uzbek girih lattice watermark for white editorial cards.
 */
export const SamarkandCornerWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 160"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g stroke="#0E8A91" strokeWidth="1" opacity="0.22">
      <path d="M80 10 L98 62 L150 80 L98 98 L80 150 L62 98 L10 80 L62 62 Z" />
      <rect x="38" y="38" width="84" height="84" transform="rotate(45 80 80)" stroke="#124E78" />
      <rect x="38" y="38" width="84" height="84" stroke="#14735D" />
      <circle cx="80" cy="80" r="22" stroke="#124E78" />
      <circle cx="80" cy="80" r="8" stroke="#C9A24B" strokeWidth="1.2" />
      <circle cx="80" cy="80" r="3" fill="#0E8A91" fillOpacity="0.45" />
    </g>
  </svg>
);

/**
 * Bespoke Samarkand Pishtaq (Timurid Arch) portrait frame backed by glazed mosaic tilework.
 */
export const SamarkandArchPortraitFrame: React.FC<{
  src: string;
  alt: string;
}> = ({ src, alt }) => (
  <div className="relative mx-auto w-full max-w-[390px] p-3">
    {/* Outer architectural rectangular pishtaq tile panel */}
    <div
      className="relative overflow-hidden rounded-2xl border-2 border-[#124E78]/30 bg-cover bg-center p-3.5 tile-shadow"
      style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
    >
      {/* Subtle lapis vignette so the tilework looks recessed & architectural */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A2E4A]/20 via-transparent to-[#0A2E4A]/35"
        aria-hidden="true"
      />

      {/* Crisp ivory-white double inner border */}
      <div className="relative rounded-xl border border-white/75 bg-white/95 p-2.5 backdrop-blur-[1px]">
        {/* Top ornamental star centered above the arch apex */}
        <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white p-0.5 shadow-sm">
          <SamarkandMajolicaStar size={24} />
        </div>

        {/* Timurid pointed arch frame around the portrait */}
        <div className="timurid-arch relative overflow-hidden border-2 border-[#0E8A91]/40 bg-[#F7FAFB]">
          <img
            src={src}
            alt={alt}
            className="aspect-[3/4] w-full object-cover object-[50%_26%]"
          />
        </div>
      </div>
    </div>
  </div>
);

/**
 * Architectural Samarkand subpage header strip with mosaic inlay and majolica star.
 */
export const SamarkandPageHeader: React.FC<{
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ eyebrow, title, description, action }) => (
  <div className="relative overflow-hidden rounded-2xl border border-[#DCE7EC] bg-white tile-shadow-sm">
    {/* Top mosaic frieze inside header card */}
    <div
      className="h-3 w-full bg-cover bg-center"
      style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
      aria-hidden="true"
    />
    <div className="samarkand-girih-bg relative flex flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-end md:px-9 md:py-10">
      <SamarkandCornerWatermark className="absolute -right-10 -bottom-10 h-44 w-44 opacity-50" />
      <div className="relative max-w-2xl">
        <div className="flex items-center gap-2">
          <SamarkandMajolicaStar size={20} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E8A91]">
            {eyebrow}
          </p>
        </div>
        <h1 className="mt-2.5 font-display text-4xl font-semibold text-[#0C2333] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-base text-[#425B6B]">{description}</p>
      </div>
      {action && <div className="relative shrink-0">{action}</div>}
    </div>
  </div>
);
