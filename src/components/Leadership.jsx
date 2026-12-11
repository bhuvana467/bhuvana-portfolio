import React from 'react';
import { HeartHandshake, Lightbulb, Medal, Trophy } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { leadershipData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  Trophy,
  Medal,
  Lightbulb,
  HeartHandshake,
};

export default function Leadership() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="leadership" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Leadership & Activities"
          title="Sportsmanship, Teamwork & Campus Involvement"
          subtitle="Representing competitive athletics alongside entrepreneurial and community service initiatives."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {leadershipData.map((item) => {
            const Icon = iconMap[item.icon] || Trophy;
            return (
              <div
                key={item.title}
                className="group flex items-center gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-5 transition-all duration-300 hover:border-cyan-500/40 hover:bg-zinc-900/75 sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    {item.category}
                  </span>
                  <h3 className="mt-0.5 text-base font-semibold text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
