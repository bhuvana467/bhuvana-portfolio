import React from 'react';
import { Cpu, Database, Terminal, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  Terminal,
  Cpu,
  Database,
};

const accentStyles = {
  cyan: {
    iconWrap: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-400',
    cardHover: 'hover:border-cyan-500/40',
    pillHover: 'hover:border-cyan-500/40 hover:text-cyan-200',
    checkColor: 'text-cyan-400',
  },
  violet: {
    iconWrap: 'border-violet-500/25 bg-violet-500/10 text-violet-400',
    cardHover: 'hover:border-violet-500/40',
    pillHover: 'hover:border-violet-500/40 hover:text-violet-200',
    checkColor: 'text-violet-400',
  },
  blue: {
    iconWrap: 'border-blue-500/25 bg-blue-500/10 text-blue-400',
    cardHover: 'hover:border-blue-500/40',
    pillHover: 'hover:border-blue-500/40 hover:text-blue-200',
    checkColor: 'text-blue-400',
  },
};

export default function Skills() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="skills" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Languages, Concepts & Database"
          subtitle="Foundational engineering toolkit focused on clean code, algorithmic thinking, and structured data management."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.map((group) => {
            const Icon = iconMap[group.icon] || Terminal;
            const styles = accentStyles[group.accent] || accentStyles.cyan;

            return (
              <div
                key={group.category}
                className={`rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900/75 ${styles.cardHover}`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {group.category}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition-colors ${styles.pillHover}`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${styles.checkColor}`}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
