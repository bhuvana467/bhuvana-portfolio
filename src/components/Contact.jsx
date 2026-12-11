import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { contactData, personalInfo } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const [ref, isVisible] = useReveal();
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback: ignore if clipboard access is denied
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Contact"
          title={contactData.heading}
          subtitle={contactData.description}
        />

        <div className="relative overflow-hidden rounded-3xl border border-zinc-800/90 bg-gradient-to-br from-zinc-900/75 via-zinc-900/50 to-zinc-950 p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]"
          />

          <div className="relative grid gap-4 sm:grid-cols-2">
            {/* Email Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-5 transition-colors hover:border-cyan-500/40">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex min-w-0 flex-1 items-center gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Email
                  </div>
                  <div className="truncate text-sm font-medium text-white sm:text-base">
                    {personalInfo.email}
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-5 transition-colors hover:border-cyan-500/40">
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex min-w-0 flex-1 items-center gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Phone
                  </div>
                  <div className="truncate text-sm font-medium text-white sm:text-base">
                    {personalInfo.phone}
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-5 transition-all hover:border-zinc-600 hover:bg-zinc-900/70"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800/80 text-zinc-200">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    GitHub
                  </div>
                  <div className="truncate text-sm font-medium text-white sm:text-base">
                    github.com/bhuvana467
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-5 transition-all hover:border-blue-500/40 hover:bg-zinc-900/70"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    LinkedIn
                  </div>
                  <div className="truncate text-sm font-medium text-white sm:text-base">
                    Bhuvana T
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400" />
            </a>
          </div>

          {/* Direct Email CTA & Location */}
          <div className="relative mt-6 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/80 pt-6 sm:flex-row sm:items-center">
            <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{personalInfo.location}</span>
            </div>

            <a
              href={`mailto:${personalInfo.email}?subject=Hello%20Bhuvana%20-%20Connecting%20via%20Portfolio`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/35 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="h-4 w-4" />
              Send an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
