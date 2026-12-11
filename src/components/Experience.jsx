import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { experienceData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Experience() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-y border-zinc-800/60 bg-zinc-950/50 py-20 sm:py-24"
    >
      {/* Subtle violet ambient glow to visually distinguish Experience from Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[110px]"
      />

      <div
        ref={ref}
        className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Professional Experience"
          title="Industry Internship"
          subtitle="Applying algorithmic design and optimization techniques to solve real-world industrial challenges."
        />

        <div className="relative pl-6 sm:pl-8">
          {/* Distinct Violet Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500/50 to-transparent sm:left-3.5"
          />

          {experienceData.map((exp) => (
            <article
              key={`${exp.organization}-${exp.duration}`}
              className="relative rounded-2xl border border-violet-500/25 bg-gradient-to-br from-zinc-900/80 via-zinc-900/55 to-violet-950/20 p-6 shadow-xl shadow-black/30 sm:p-8"
            >
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#09090b] shadow-[0_0_12px_rgba(139,92,246,0.75)] sm:-left-[27px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>

              <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-300 font-mono">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.organization}
                  </div>
                  <h3 className="mt-1.5 text-2xl font-bold text-white">
                    {exp.position}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" />
                    {exp.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-medium text-violet-200">
                    <Calendar className="h-3.5 w-3.5 text-violet-300" />
                    {exp.duration}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {exp.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-1.5 font-mono text-xs text-zinc-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
