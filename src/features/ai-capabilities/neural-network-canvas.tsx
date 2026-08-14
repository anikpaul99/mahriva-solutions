"use client";

import Image from "next/image";

export function NeuralNetworkCanvas() {
  return (
    <div className="group relative h-[340px] w-full max-w-[480px] overflow-hidden rounded-[24px] border border-slate-200/60 bg-gradient-to-br from-slate-50 to-white shadow-sm">
      {/* AI Visual */}
      <Image
        src="/images/ai-neural-visual.jpg"
        alt="Abstract neural network visualization representing Mahriva's AI capabilities"
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 100vw, 480px"
        priority={false}
      />

      {/* Subtle animated shimmer overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer" />

      {/* Soft vignette edges */}
      <div className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0_0_40px_rgba(255,255,255,0.4)]" />
    </div>
  );
}
