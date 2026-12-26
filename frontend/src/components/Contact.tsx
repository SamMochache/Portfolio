import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { LockIcon, ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface FormState {
  name: string;
  organization: string;
  inquiry: string;
  contact: string;
}

const steps = [
  { label: 'About you', hint: 'First, a little introduction.' },
  { label: 'The project', hint: 'What are you looking to build?' },
  { label: 'Stay in touch', hint: 'Where can I reach you?' }
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState<FormState>({
    name: '', organization: '', inquiry: '', contact: ''
  });
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  function nextStep() {
    if (step === 0 && !form.name.trim()) {
      setError('Please add your name to continue.');
      return;
    }
    if (step === 1 && !form.inquiry.trim()) {
      setError('A short project description will help me understand your inquiry.');
      return;
    }
    setError('');
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  const inputStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '1px solid var(--border-medium)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    fontSize: '0.95rem',
    width: '100%',
    padding: '14px 0',
    outline: 'none',
    transition: 'border-color 0.3s ease'
  };
  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    fontSize: '0.65rem',
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    color: 'var(--text-tertiary)',
    display: 'block',
    marginBottom: '8px'
  };
  const fieldVariants = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <section id="contact" ref={ref} className="py-32 md:py-40"
      style={{ backgroundColor: 'var(--bg-primary)' }} aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}>
            <p className="font-body text-xs uppercase mb-6"
              style={{ color: 'var(--accent-gold)', letterSpacing: '0.3em' }}>
              Get in touch
            </p>
            <h2 id="contact-heading" className="font-heading font-light mb-8"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: 'var(--text-primary)', lineHeight: 1.15 }}>
              Have something in mind?
            </h2>
            <p className="font-body font-light text-base leading-relaxed mb-10"
              style={{ color: 'var(--text-secondary)' }}>
              Tell me a little about what you are working on. A few short steps are all it takes to start a conversation.
            </p>
            <div className="flex items-start gap-3 p-5"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
              <LockIcon size={14} style={{ color: 'var(--accent-gold)', marginTop: '2px', flexShrink: 0 }} />
              <p className="font-body font-light text-xs leading-relaxed"
                style={{ color: 'var(--text-tertiary)' }}>
                Your details are used to respond to your inquiry. Messages are reviewed personally.
              </p>
            </div>
          </motion.div>

          <motion.div className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}>
            {submitted ? (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6 py-16">
                <div className="w-12 h-px" style={{ backgroundColor: 'var(--accent-gold)' }} />
                <h3 className="font-heading font-light text-2xl" style={{ color: 'var(--text-primary)' }}>
                  Thank you, {form.name.split(' ')[0]}.
                </h3>
                <p className="font-body font-light text-sm leading-relaxed max-w-sm"
                  style={{ color: 'var(--text-secondary)' }}>
                  Your details have been captured in this form. The contact submission still needs a connected delivery endpoint before messages can be sent.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
                <div className="flex items-center gap-3 mb-2" aria-label={`Step ${step + 1} of ${steps.length}`}>
                  {steps.map((item, index) => (
                    <React.Fragment key={item.label}>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center justify-center rounded-full text-xs"
                          style={{
                            width: 28, height: 28,
                            backgroundColor: index <= step ? 'var(--accent-gold)' : 'var(--bg-card)',
                            color: index <= step ? 'var(--bg-primary)' : 'var(--text-tertiary)',
                            border: '1px solid var(--border-medium)'
                          }}>
                          {index < step ? <Check size={13} /> : index + 1}
                        </span>
                        <span className="hidden sm:block font-body text-[10px] uppercase tracking-[0.16em]"
                          style={{ color: index === step ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>
                          {item.label}
                        </span>
                      </div>
                      {index < steps.length - 1 && <div className="h-px flex-1"
                        style={{ backgroundColor: index < step ? 'var(--accent-gold)' : 'var(--border-medium)' }} />}
                    </React.Fragment>
                  ))}
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-body text-xs uppercase mb-2"
                      style={{ color: 'var(--accent-gold)', letterSpacing: '0.25em' }}>
                      Step 0{step + 1} / 0{steps.length}
                    </p>
                    <h3 className="font-heading font-light text-2xl md:text-3xl"
                      style={{ color: 'var(--text-primary)' }}>{steps[step].label}</h3>
                    <p className="font-body font-light text-sm mt-2"
                      style={{ color: 'var(--text-secondary)' }}>{steps[step].hint}</p>
                  </div>
                </div>

                <div className="relative min-h-[190px]">
                  <AnimatePresence mode="wait">
                    <motion.div key={step} variants={fieldVariants} initial="initial" animate="animate"
                      exit="exit" transition={{ duration: 0.28 }} className="flex flex-col gap-7">
                      {step === 0 && (
                        <>
                          <div>
                            <label htmlFor="name" style={labelStyle}>Full name</label>
                            <input id="name" name="name" type="text" required value={form.name}
                              onChange={handleChange} placeholder="Your name" style={inputStyle} autoComplete="name"
                              autoFocus />
                          </div>
                          <div>
                            <label htmlFor="organization" style={labelStyle}>Organization / venture <span className="normal-case tracking-normal">(optional)</span></label>
                            <input id="organization" name="organization" type="text" value={form.organization}
                              onChange={handleChange} placeholder="Company, team or project" style={inputStyle}
                              autoComplete="organization" />
                          </div>
                        </>
                      )}
                      {step === 1 && (
                        <div>
                          <label htmlFor="inquiry" style={labelStyle}>What would you like to discuss?</label>
                          <textarea id="inquiry" name="inquiry" required rows={5} value={form.inquiry}
                            onChange={handleChange} placeholder="A few sentences about the project, challenge or idea..."
                            style={{ ...inputStyle, border: '1px solid var(--border-medium)', padding: '14px 16px', resize: 'vertical' }}
                            autoFocus />
                        </div>
                      )}
                      {step === 2 && (
                        <div>
                          <label htmlFor="contact" style={labelStyle}>Email address</label>
                          <input id="contact" name="contact" type="email" required value={form.contact}
                            onChange={handleChange} placeholder="you@example.com" style={inputStyle}
                            autoComplete="email" autoFocus />
                          <div className="mt-7 p-4" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
                            <p className="font-body text-[10px] uppercase tracking-[0.2em] mb-3"
                              style={{ color: 'var(--text-tertiary)' }}>Your inquiry</p>
                            <p className="font-body text-sm" style={{ color: 'var(--text-primary)' }}>{form.name} · {form.contact || 'Email not entered'}</p>
                            {form.organization && <p className="font-body text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{form.organization}</p>}
                            <p className="font-body text-sm mt-3 whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>{form.inquiry}</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="font-body text-xs" style={{ color: '#B45345' }} role="alert">{error}</motion.p>}

                <div className="flex items-center justify-between pt-2">
                  <button type="button" onClick={() => { setError(''); setStep((current) => Math.max(0, current - 1)); }}
                    disabled={step === 0}
                    className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.18em] py-3 disabled:opacity-0"
                    style={{ color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  {step < steps.length - 1 ? (
                    <button type="button" onClick={nextStep}
                      className="inline-flex items-center gap-3 font-body text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all duration-300"
                      style={{ border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)' }}>
                      Continue <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button type="submit"
                      className="inline-flex items-center gap-3 font-body text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all duration-300"
                      style={{ border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)' }}>
                      Review complete <Check size={14} />
                    </button>
                  )}
                </div>
                <p className="font-body text-[11px] italic" style={{ color: 'var(--text-tertiary)' }}>
                  No lengthy forms. Just the essentials.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
