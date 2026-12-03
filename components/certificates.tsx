"use client";

import React from "react";
import { ArrowUpRight, Award, FileText, Languages, SlidersHorizontal, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SlideEyebrow, SlideHeading } from "@/components/ui/slide-transition";
import { LiquidGlassTab } from "@/components/ui/liquid-glass-tab";
import { CERTIFICATES, CERTIFICATES_CONTENT } from "@/lib/data";

function getCertificateIcon(id: string) {
  switch (id) {
    case "german-for-beginners":
      return <Languages className="w-5 h-5 sm:w-6 sm:h-6" />;
    case "intro-to-generative-ai":
      return <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />;
    case "intro-to-generative-ai-studio":
      return <SlidersHorizontal className="w-5 h-5 sm:w-6 sm:h-6" />;
    default:
      return <Award className="w-5 h-5 sm:w-6 sm:h-6" />;
  }
}

export function Certificates() {
  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-32 px-4 sm:px-12 md:px-16 border-t border-white/[0.06] bg-[#050505] overflow-hidden w-full max-w-full"
    >
      {/* Subtle Silver Refractive Ambient Light Pools Behind Liquid Glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/4 top-1/3 -translate-y-1/2 w-96 h-96 rounded-full blur-[130px]"
          style={{ background: "rgba(210, 220, 236, 0.08)" }}
        />
        <div
          className="absolute right-1/5 bottom-1/4 w-80 h-80 rounded-full blur-[120px]"
          style={{ background: "rgba(180, 194, 216, 0.07)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <SlideEyebrow>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs uppercase tracking-[0.3em] text-[#d9b97a] font-medium">
                  {CERTIFICATES_CONTENT.eyebrow}
                </span>
                <div className="h-[1px] w-12 bg-[#d9b97a]/30" />
              </div>
            </SlideEyebrow>
            <SlideHeading delay={40}>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
                {CERTIFICATES_CONTENT.heading}
              </h2>
            </SlideHeading>
          </div>

          <Reveal delay={60}>
            <div className="flex flex-col items-start md:items-end gap-4 max-w-md">
              <p className="text-sm text-[#8a8a86] font-light leading-relaxed md:text-right">
                {CERTIFICATES_CONTENT.subtitle}
              </p>
              <a
                href={CERTIFICATES_CONTENT.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-white/90 hover:text-white hover:border-white/40 hover:bg-white/[0.08] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              >
                <FileText className="w-3.5 h-3.5 text-[#d9b97a]" />
                <span>{CERTIFICATES_CONTENT.pdfLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#d9b97a] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Control-Center Liquid Glass Tabs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {CERTIFICATES.map((cert, index) => (
            <Reveal key={cert.id} delay={60 + index * 30} className="h-full min-w-0">
              <LiquidGlassTab
                icon={getCertificateIcon(cert.id)}
                title={cert.title}
                subtitle={cert.focusArea}
                description={cert.description}
                badge={String(index + 1).padStart(2, "0")}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
