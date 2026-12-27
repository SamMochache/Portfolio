import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';

function AnimatedGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.045 }}>
        <defs>
          <pattern id="hero-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" />
          </pattern>
          <pattern id="hero-grid-large" width="400" height="400" patternUnits="userSpaceOnUse">
            <path d="M 400 0 L 0 0 0 400" fill="none" stroke="var(--accent-gold)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
        <rect width="100%" height="100%" fill="url(#hero-grid-large)" />
      </svg>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 20% 50%, transparent 40%, var(--bg-primary) 100%)' }} />
      <motion.div
        className="absolute top-0 bottom-0 w-px"
        style={{ left: '18%', background: 'linear-gradient(to bottom, transparent, var(--accent-gold), transparent)', opacity: 0.08 }}
        animate={{ opacity: [0.035, 0.085, 0.035] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function ScrollIndicator() {
  return (
    <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
      <span className="font-body text-[9px] uppercase tracking-[0.25em]" style={{ color: 'var(--text-tertiary)' }}>Scroll to explore</span>
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ color: 'var(--accent-gold)' }}
      >
        <ArrowDownRight size={15} />
      </motion.div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.18 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] } }
  };

  return (
    <section ref={ref} id="hero" className="relative min-h-[92vh] flex items-center overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }} aria-label="Introduction">
      <AnimatedGrid />
      <motion.div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 w-full pt-28 pb-36" style={{ y, opacity }}>
        <motion.div className="max-w-5xl" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-9">
            <span className="font-body text-[10px] uppercase" style={{ color: 'var(--accent-gold)', letterSpacing: '0.28em' }}>Software Engineer</span>
            <span className="w-8 h-px" style={{ backgroundColor: 'var(--border-medium)' }} />
            <span className="inline-flex items-center gap-1.5 font-body text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--text-tertiary)' }}>
              <MapPin size={11} /> Nairobi, Kenya
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="font-heading font-light leading-[0.98] mb-8 max-w-5xl" style={{ fontSize: 'clamp(3.4rem, 8.2vw, 7.8rem)', color: 'var(--text-primary)', letterSpacing: '-0.045em' }}>
            I build software<br />
            for <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>real-world</span><br />
            problems.
          </motion.h1>

          <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-10 max-w-5xl">
            <p className="font-body font-light text-base md:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              Full-stack products, dependable backend systems and AI-enabled tools — designed with security, thoughtful architecture and practical outcomes in mind.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#work" onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-3 font-body text-[10px] uppercase px-6 py-4 transition-all duration-300" style={{ backgroundColor: 'var(--accent-gold)', color: 'var(--bg-primary)', letterSpacing: '0.16em' }}>
                Explore selected work <ArrowDownRight size={14} />
              </a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-2 font-body text-[10px] uppercase px-5 py-4 transition-all duration-300" style={{ border: '1px solid var(--border-medium)', color: 'var(--text-primary)', letterSpacing: '0.16em' }}>
                Get in touch <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-20 pt-6 max-w-5xl" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {[
              { label: '01 / Build', value: 'Full-stack platforms' },
              { label: '02 / Engineer', value: 'Backend & APIs' },
              { label: '03 / Explore', value: 'Applied AI & security' }
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <span className="font-body text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent-gold)' }}>{item.label}</span>
                <span className="font-heading text-xl md:text-2xl font-light" style={{ color: 'var(--text-primary)' }}>{item.value}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
      <ScrollIndicator />
    </section>
  );
}
