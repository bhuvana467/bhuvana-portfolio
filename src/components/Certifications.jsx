import React from 'react';
import { Award, BadgeCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { certificationsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Certifications() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="certifications" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Certifications"
          title="Credentials & Continuous Learning"
          subtitle="Completed programs strengthening technical software development, entrepreneurship, and professional skills."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {certificationsData.map((cert) => (
            <article
              key={`${cert.title}-${cert.issuer}`}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-zinc-900/75"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                    {cert.type}
                  </span>
                </div>

                <h3 className="text-lg font-semibold leading-snug text-white group-hover:text-blue-200 transition-colors">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-zinc-800/80 pt-4 text-sm text-zinc-400">
                <BadgeCheck className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{cert.issuer}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
