import React from 'react';
import { Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { educationData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Education() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="education" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Education"
          title="Academic Foundation"
          subtitle="Structured coursework in Computer Science and Business Systems backed by consistent academic performance."
        />

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/60 via-blue-500/40 to-zinc-800 sm:left-3.5"
          />

          <div className="space-y-6">
            {educationData.map((item) => (
              <article
                key={item.degree}
                className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-6 transition-all duration-300 hover:border-cyan-500/40 hover:bg-zinc-900/75 sm:p-7"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[26px] ${
                    item.current
                      ? 'border-cyan-400 bg-[#09090b] shadow-[0_0_12px_rgba(34,211,238,0.65)]'
                      : 'border-zinc-600 bg-[#09090b] group-hover:border-cyan-400'
                  }`}
                >
                  {item.current && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  )}
                </span>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-800/70 px-3 py-1 font-mono text-xs text-zinc-300">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {item.duration}
                      </span>
                      {item.current && (
                        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
                          Pursuing
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {item.degree}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 text-zinc-300">
                        <GraduationCap className="h-4 w-4 text-violet-400" />
                        {item.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-zinc-500" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Score Badge */}
                  <div className="shrink-0 self-start rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-2.5 text-left sm:text-right">
                    <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500 sm:justify-end">
                      <Award className="h-3.5 w-3.5 text-cyan-400" />
                      {item.scoreLabel}
                    </div>
                    <div className="mt-0.5 font-mono text-xl font-bold text-white">
                      {item.scoreValue}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
