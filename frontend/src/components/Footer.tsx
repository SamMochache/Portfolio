import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-16" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)' }} role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          className="flex flex-col items-center gap-5 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <span className="font-heading text-2xl font-light" style={{ color: 'var(--accent-gold)', letterSpacing: '0.15em' }}>
            Sam Mochache
          </span>
          <p className="font-body font-light text-xs" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.15em' }}>
            Precision-engineered digital infrastructure.
          </p>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--border-medium)' }} />
          <nav aria-label="Legal" className="flex items-center justify-center gap-6">
            <Link to="/privacy" className="font-body text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-70" style={{ color: 'var(--text-secondary)' }}>
              Privacy Policy
            </Link>
          </nav>
          <p className="font-body font-light text-xs" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.1em' }}>
            © {year} Sam Mochache. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
