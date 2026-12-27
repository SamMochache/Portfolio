import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
const PORTRAIT_URL = "/Sam_Mochache.png";

function GrainOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        borderRadius: '14px',
        opacity: 0.025,
        mixBlendMode: 'overlay'
      }}
      aria-hidden="true">

      <filter id="grain-portrait">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.75"
          numOctaves="4"
          stitchTiles="stitch" />

        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-portrait)" />
    </svg>);

}
interface PortraitProps {
  isInView: boolean;
}
function ExecutivePortrait({ isInView }: PortraitProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const filterDark = 'grayscale(100%) contrast(1.18) brightness(0.88)';
  const filterLight = 'saturate(1) contrast(1.02) brightness(1)';
  const filterHover = 'grayscale(0%) contrast(1.05) brightness(0.95)';
  const shadowDark =
  '0 0 60px rgba(255,255,255,0.03), 0 20px 60px rgba(0,0,0,0.5)';
  const shadowLight = '0 8px 40px rgba(0,0,0,0.08), 0 2px 12px rgba(0,0,0,0.05)';
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24
      }}
      animate={
      isInView ?
      {
        opacity: 1,
        y: 0
      } :
      {}
      }
      transition={{
        duration: 0.9,
        delay: 0.35,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="relative flex justify-center lg:justify-end">

      {/* Portrait container */}
      <div
        className="relative group"
        style={{
          width: '100%',
          maxWidth: '420px'
        }}>

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            borderRadius: '14px',
            background: isDark ?
            'radial-gradient(ellipse at center, transparent 45%, rgba(11,11,15,0.55) 100%)' :
            'none'
          }}
          aria-hidden="true" />


        {/* Grain overlay */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            borderRadius: '14px',
            overflow: 'hidden'
          }}>

          <GrainOverlay />
        </div>

        {/* Portrait image */}
        <img
          src={PORTRAIT_URL}
          alt="Sam Mochache — Digital Architect & Full-Stack Engineer"
          loading="lazy"
          decoding="async"
          className="w-full block"
          style={{
            borderRadius: '14px',
            filter: isDark ? filterDark : filterLight,
            boxShadow: isDark ? shadowDark : shadowLight,
            transition: 'filter 0.5s ease, box-shadow 0.4s ease',
            aspectRatio: '1 / 1',
            objectFit: 'cover',
            objectPosition: 'center top'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.filter = isDark ? filterHover : 'saturate(1.02) contrast(1.03)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.filter = isDark ? filterDark : filterLight;
          }} />


        {/* Subtle gold accent line — bottom left */}
        <motion.div
          className="absolute -bottom-4 left-0"
          style={{
            width: '48px',
            height: '1px',
            backgroundColor: 'var(--accent-gold)',
            opacity: 0.5
          }}
          initial={{
            scaleX: 0,
            originX: 0
          }}
          animate={
          isInView ?
          {
            scaleX: 1
          } :
          {}
          }
          transition={{
            duration: 0.8,
            delay: 0.7,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          aria-hidden="true" />

      </div>
    </motion.div>);

}
export function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };
  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 md:py-40"
      style={{
        backgroundColor: 'var(--bg-primary)'
      }}
      aria-labelledby="about-heading">

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Top row: decorative number + section label */}
        <motion.div
          className="flex items-start gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}>

          <motion.span
            variants={itemVariants}
            className="font-heading font-light select-none hidden lg:block"
            style={{
              fontSize: '5rem',
              lineHeight: 1,
              color: 'var(--text-primary)',
              opacity: 0.04,
              letterSpacing: '-0.05em',
              marginTop: '-0.5rem'
            }}
            aria-hidden="true">

            01
          </motion.span>
          <motion.p
            variants={itemVariants}
            className="font-body text-xs uppercase pt-1"
            style={{
              color: 'var(--accent-gold)',
              letterSpacing: '0.3em'
            }}>

            About
          </motion.p>
        </motion.div>

        {/* Main content grid: text left, portrait right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left: Text content */}
          <motion.div
            className="lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}>

            {/* Heading */}
            <motion.h2
              id="about-heading"
              variants={itemVariants}
              className="font-heading font-light mb-10"
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                lineHeight: 1.15,
                color: 'var(--text-primary)',
                letterSpacing: '-0.01em'
              }}>

              A Digital Architect Operating at the Intersection of Engineering
              and Business Strategy
            </motion.h2>

            {/* Body paragraphs */}
            <motion.div variants={itemVariants} className="space-y-6 mb-16">
              <p
                className="font-body font-light text-base leading-relaxed"
                style={{
                  color: 'var(--text-secondary)'
                }}>

                I design and develop digital systems with a focus on sound
                engineering, dependable infrastructure, data protection, and
                practical business needs.
              </p>
              <p
                className="font-body font-light text-base leading-relaxed"
                style={{
                  color: 'var(--text-secondary)'
                }}>

                My work spans backend platforms, full-stack applications,
                automation, and intelligent systems. I value clear architecture,
                maintainable software, and solutions grounded in real requirements.
              </p>
              <p
                className="font-body font-light text-base leading-relaxed"
                style={{
                  color: 'var(--text-secondary)'
                }}>

                I approach each project with care, technical curiosity, and an
                emphasis on building software that is useful, secure, and
                maintainable.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-7" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <div>
                <p className="font-body text-[9px] uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--accent-gold)' }}>Education</p>
                <p className="font-heading text-lg font-light" style={{ color: 'var(--text-primary)' }}>BSc Applied Computing</p>
                <p className="font-body text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>KCA University · Information Security & Forensics</p>
              </div>
              <div>
                <p className="font-body text-[9px] uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--accent-gold)' }}>Based in</p>
                <p className="font-heading text-lg font-light" style={{ color: 'var(--text-primary)' }}>Nairobi, Kenya</p>
                <p className="font-body text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>Building for practical, real-world use</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="w-full max-w-[340px] md:max-w-[420px]">
              <ExecutivePortrait isInView={isInView} />
            </div>
          </div>
        </div>
      </div>
    </section>);

}
