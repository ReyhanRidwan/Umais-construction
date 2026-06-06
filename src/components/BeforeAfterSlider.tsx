/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  heightClass?: string;
}

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  heightClass = "aspect-[16/10] md:aspect-video"
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 ${heightClass} group select-none`}>
      {/* ==========================================
          UNDERLAY IMAGE: AFTER (SESUDAH) 
          ==========================================
          Renders on the right side by default because it is covered on the left.
      */}
      <img
        src={afterUrl}
        alt="Setelah Konstruksi"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />
      <div className="absolute top-4 right-4 z-10 rounded bg-orange-600 px-2.5 py-1 text-[10px] font-mono font-black tracking-wider text-white uppercase shadow-md">
        SESUDAH (AFTER)
      </div>

      {/* ==========================================
          OVERLAY IMAGE: BEFORE (SEBELUM)
          ==========================================
          Renders on the left, clipped by the slider position polygon.
          Because it is absolute inset-0 object-cover, it never shifts or stretches.
      */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
        }}
      >
        <img
          src={beforeUrl}
          alt="Sebelum Konstruksi"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        />
        <div className="absolute top-4 left-4 z-10 rounded bg-black/75 px-2.5 py-1 text-[10px] font-mono font-black tracking-wider text-white uppercase backdrop-blur-2xs shadow-md">
          SEBELUM (BEFORE)
        </div>
      </div>

      {/* ==========================================
          SPLIT OVERLAY BAR & HANDLE
          ==========================================
      */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-orange-600 rounded-full border-2 border-white flex items-center justify-center shadow-2xl pointer-events-none">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 9l-4 4 4 4m8-8l4 4-4 4"
            />
          </svg>
        </div>
      </div>

      {/* ==========================================
          TRANSPARENT CONTROL RANGE INPUT
          ==========================================
      */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
        aria-label="Before after image comparison slider"
      />
    </div>
  );
}
