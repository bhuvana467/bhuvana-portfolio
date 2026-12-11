import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090b] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-semibold text-white">
            {personalInfo.name}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            {personalInfo.role} • {personalInfo.college}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-blue-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Send Email"
            className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-400"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
