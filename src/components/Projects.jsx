import React from 'react';
import { Check, Cpu, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';
import surfaceAiImg from '../assets/project-surfaceai.jpg';
import beADesignerImg from '../assets/project-beadesigner.jpg';
import steelCuttingImg from '../assets/project-steelcutting.jpg';

const standardProjects = [
  {
    name: 'SurFaceAI',
    category: 'Academic Project',
    image: surfaceAiImg,
    imageAlt: 'SurFaceAI facial landmark mesh and GAN post-operative analysis illustration',
    description:
      'Developed a GAN-based application to generate photorealistic post-operative facial images and evaluated outcomes using facial landmarks and geometric measurements.',
    concepts: [
      'GAN',
      'Facial Landmarks',
      'Geometric Measurements',
      'Image Generation',
    ],
  },
  {
    name: 'Be A Designer',
    category: 'Academic Project',
    image: beADesignerImg,
    imageAlt: 'Be A Designer digital tailor and customer service platform illustration',
    description:
      'Developed a tailor–customer platform with rating-based tailor selection, service requests, and communication features, enabling convenient request management and reducing the need for frequent physical visits.',
    concepts: [
      'Rating-Based Tailor Selection',
      'Service Requests',
      'Customer–Tailor Communication',
      'Request Management',
    ],
  },
];

const steelCuttingProject = {
  name: 'Steel Cutting Optimization',
  category: 'Web Application | Internship Project – AGF Technik',
  image: steelCuttingImg,
  imageAlt: 'Steel Cutting Optimization 12,000 mm stock bar cutting patterns illustration',
  description:
    'Analyzed a real-world steel cutting optimization problem and developed an application to minimize material wastage while fulfilling customer requirements. Designed and developed a solution to generate and evaluate efficient cutting patterns using First Fit Decreasing, Best Fit Decreasing, and Branch and Bound techniques.',
  keyFeatures: [
    'Customer requirement input through steel lengths and quantities',
    'Fixed stock steel length of 12,000 mm',
    'Generation of efficient cutting combinations',
    'Ensures cutting combinations do not exceed the stock length',
    'Minimizes unused material and steel wastage',
    'Displays cutting patterns, utilization, and scrap',
    'Compares different optimization approaches',
  ],
  algorithms: [
    'First Fit Decreasing (FFD)',
    'Best Fit Decreasing (BFD)',
    'Branch and Bound',
  ],
};

export default function Projects() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="projects" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Projects"
          title="Featured Engineering & Academic Work"
          subtitle="Practical applications spanning generative AI evaluation, service platforms, and industrial cutting-stock optimization."
        />

        {/* Top Row: Two Balanced Academic Project Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {standardProjects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/45 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-zinc-900/75 hover:shadow-xl hover:shadow-cyan-950/20"
            >
              {/* Project Visual */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-zinc-950/85 px-3 py-1 text-xs font-medium text-cyan-300 backdrop-blur-md">
                  <Layers className="h-3.5 w-3.5" />
                  {project.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                  {project.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.concepts.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Row: Featured Industrial Optimization Project Card */}
        <article className="group mt-6 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/45 transition-all duration-300 hover:border-cyan-500/40 hover:bg-zinc-900/75 hover:shadow-xl hover:shadow-cyan-950/20">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Column */}
            <div className="relative flex min-w-0 flex-col justify-between border-b border-zinc-800/80 bg-zinc-950 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="relative aspect-video w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[320px]">
                <img
                  src={steelCuttingProject.image}
                  alt={steelCuttingProject.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent"
                />
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
                  <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-violet-500/35 bg-zinc-950/85 px-2.5 py-1 text-[11px] font-medium text-violet-300 backdrop-blur-md sm:px-3 sm:text-xs">
                    <Cpu className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{steelCuttingProject.category}</span>
                  </span>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md sm:text-xs">
                    12,000 mm Stock
                  </span>
                </div>
              </div>
            </div>

            {/* Details Column */}
            <div className="min-w-0 p-6 sm:p-8 lg:col-span-7">
              <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-cyan-300">
                {steelCuttingProject.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {steelCuttingProject.description}
              </p>

              {/* Key Features */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {steelCuttingProject.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Algorithms */}
              <div className="mt-6 border-t border-zinc-800/80 pt-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Optimization Algorithms
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {steelCuttingProject.algorithms.map((algo) => (
                    <span
                      key={algo}
                      className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200"
                    >
                      {algo}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
