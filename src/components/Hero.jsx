import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Info,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Detect any PDF placed inside src/assets/ at build time
const bundledPdfs = import.meta.glob('/src/assets/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
});

async function findPublicResume() {
  try {
    const res = await fetch('/resume.pdf', { method: 'GET' });
    const contentType = res.headers.get('content-type') || '';
    return res.ok && contentType.includes('application/pdf') ? '/resume.pdf' : null;
  } catch {
    return null;
  }
}

export default function Hero() {
  const bundledResumeUrl = Object.values(bundledPdfs)[0] || null;
  const [resumeUrl, setResumeUrl] = useState(bundledResumeUrl);
  const [showResumeNotice, setShowResumeNotice] = useState(false);

  const handleResumeCheck = async () => {
    const foundUrl = await findPublicResume();
    if (foundUrl) {
      setResumeUrl(foundUrl);
      const link = document.createElement('a');
      link.href = foundUrl;
      link.download = 'Bhuvana_Tamilvanan_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    setShowResumeNotice((prev) => !prev);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle Ambient Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-violet-600/15 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary Intro Column */}
          <div className="lg:col-span-8">
            {/* Academic & Location Pill */}
            <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-2xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs text-zinc-300 backdrop-blur-sm sm:rounded-full sm:py-1.5 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{personalInfo.role}</span>
              </span>
              <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                <span>{personalInfo.location}</span>
              </span>
            </div>

            {/* Prominent Name Display */}
            <p className="mb-2 font-mono text-sm font-medium tracking-wide text-cyan-400 sm:text-base">
              Hello, I&apos;m
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-6xl">
              <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>

            {/* Main Headline */}
            <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text sm:text-2xl">
              {personalInfo.headline}
            </p>

            {/* Supporting Description */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {personalInfo.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-cyan-500/35 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                View My Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download="Bhuvana_Tamilvanan_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-all duration-300 hover:border-cyan-500/50 hover:bg-zinc-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleResumeCheck}
                  aria-expanded={showResumeNotice}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-6 py-3.5 text-sm font-semibold text-zinc-300 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 text-zinc-400" />
                  Download Resume
                </button>
              )}
            </div>

            {/* Honest notice when no resume PDF exists in project assets */}
            {!resumeUrl && showResumeNotice && (
              <div
                role="status"
                className="mt-4 flex max-w-xl items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/90 p-3.5 text-xs leading-relaxed text-zinc-300"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  Resume PDF is not currently included in the project assets. You can
                  request a copy directly via{' '}
                  <a
                    href={`mailto:${personalInfo.email}?subject=Resume%20Request%20-%20Bhuvana%20Tamilvanan`}
                    className="font-medium text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
                  >
                    {personalInfo.email}
                  </a>
                  .
                </div>
              </div>
            )}

            {/* Quick Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-900/50 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800/70 hover:text-white"
              >
                <Github className="h-4 w-4 text-zinc-400" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-900/50 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-blue-500/40 hover:bg-zinc-800/70 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-900/50 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-cyan-500/40 hover:bg-zinc-800/70 hover:text-white"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Right Column: Subtle Developer Profile Card */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="relative rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6 backdrop-blur-md shadow-2xl shadow-black/50">
              <div
                aria-hidden="true"
                className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/20 blur-sm"
              />
              <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="font-mono text-xs text-zinc-500">profile.json</span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-6 text-zinc-300">
                <code>
                  <span className="text-zinc-500">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-400">&quot;name&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{personalInfo.name}&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-400">&quot;degree&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;B.Tech CSBS&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-400">&quot;college&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;TCE, Madurai&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-400">&quot;cgpa&quot;</span>:{' '}
                  <span className="text-violet-300">8.33</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-400">&quot;languages&quot;</span>:{' '}
                  <span className="text-zinc-400">[</span>
                  <span className="text-amber-200">&quot;C&quot;</span>,{' '}
                  <span className="text-amber-200">&quot;C++&quot;</span>,{' '}
                  <span className="text-amber-200">&quot;Java&quot;</span>
                  <span className="text-zinc-400">]</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-400">&quot;focus&quot;</span>:{' '}
                  <span className="text-zinc-400">[</span>
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;Algorithms&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;Optimization&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;Backend Dev&quot;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-zinc-400">]</span>
                  {'\n'}
                  <span className="text-zinc-500">{'}'}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
