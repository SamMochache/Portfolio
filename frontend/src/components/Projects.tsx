import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Layers3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

interface ProjectCardProps {
  project: (typeof PROJECTS)[number];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const navigate = useNavigate();
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay: index * 0.09, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col min-h-[390px] p-7 md:p-9 overflow-hidden"
      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
    >
      <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ backgroundColor: 'var(--accent-gold)' }} />
      <div className="flex items-start justify-between gap-4 mb-12">
        <span className="font-body text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent-gold)' }}>{project.category}</span>
        <span className="font-heading text-4xl font-light" style={{ color: 'var(--text-primary)', opacity: 0.12 }}>{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="mb-7">
        <div className="w-11 h-11 flex items-center justify-center mb-6" style={{ color: 'var(--accent-gold)', border: '1px solid var(--border-medium)' }}>
          <Layers3 size={19} strokeWidth={1.4} />
        </div>
        <h3 className="font-heading font-light text-2xl md:text-3xl mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
        <p className="font-body font-light text-sm leading-relaxed max-w-lg" style={{ color: 'var(--text-secondary)' }}>{project.shortDescription}</p>
      </div>

      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-7">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="font-body text-[9px] uppercase px-2.5 py-1.5 tracking-[0.12em]" style={{ color: 'var(--text-tertiary)', border: '1px solid var(--border-subtle)' }}>{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <button onClick={() => navigate(`/work/${project.slug}`)} className="inline-flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.16em] transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--accent-gold)' }}>
            Explore project <ArrowRight size={13} />
          </button>
          {project.externalUrl && (
            <a href={project.externalUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} externally`} className="p-2 transition-colors duration-300" style={{ color: 'var(--text-tertiary)' }}>
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-90px' });

  return (
    <section id="work" ref={ref} className="py-28 md:py-36" style={{ backgroundColor: 'var(--bg-primary)' }} aria-labelledby="work-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-7 mb-14 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div>
            <p className="font-body text-[10px] uppercase mb-4" style={{ color: 'var(--accent-gold)', letterSpacing: '0.28em' }}>Selected work / 2026</p>
            <h2 id="work-heading" className="font-heading font-light max-w-2xl" style={{ fontSize: 'clamp(2.2rem, 4.2vw, 4rem)', color: 'var(--text-primary)', lineHeight: 1.02, letterSpacing: '-0.025em' }}>
              A few things<br /><span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>taking shape.</span>
            </h2>
          </div>
          <p className="font-body font-light text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-secondary)' }}>
            A selection of products and practical builds — from school operations and business workflows to applied AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}
