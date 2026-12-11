import React from 'react';
import { Binary, Code2, Server, SlidersHorizontal } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { aboutData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  Code2,
  Binary,
  SlidersHorizontal,
  Server,
};

export default function About() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="About Me"
          title="Driven by Problem Solving & Practical Engineering"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                {aboutData.description}
              </p>
            </div>
          </div>

          {/* Focus Highlights */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {aboutData.highlights.map((item) => {
              const Icon = iconMap[item.icon] || Code2;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:bg-zinc-900/80"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 transition-colors group-hover:border-cyan-400/40 group-hover:bg-cyan-500/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
