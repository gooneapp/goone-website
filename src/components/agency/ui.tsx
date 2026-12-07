import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { whatsappLink } from '@/lib/company';

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, desc, center = false }: {
  eyebrow?: string; title: string; desc?: string; center?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>}
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">{title}</h2>
      {desc && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{desc}</p>}
    </motion.div>
  );
}

export function PageHero({ eyebrow, title, desc, children }: {
  eyebrow: string; title: ReactNode; desc: string; children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/10 via-background to-background pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-secondary/15 blur-[120px]" />
      <div className="container relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.08]">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">{desc}</p>
          {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

export function ButtonLink({ to, children, variant = 'primary' }: {
  to: string; children: ReactNode; variant?: 'primary' | 'outline';
}) {
  const cls = variant === 'primary'
    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90'
    : 'border bg-background hover:bg-muted';
  return (
    <Link to={to} className={`inline-flex h-12 items-center gap-2 rounded-xl px-6 font-semibold transition-all hover:-translate-y-0.5 ${cls}`}>
      {children}
    </Link>
  );
}

export function WhatsAppButton({ message, children = 'WhatsApp us' }: { message?: string; children?: ReactNode }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-12 items-center gap-2 rounded-xl border bg-background px-6 font-semibold transition-all hover:-translate-y-0.5 hover:bg-muted"
    >
      <MessageCircle className="h-5 w-5 text-[#25D366]" /> {children}
    </a>
  );
}

export function CTABand({ title = 'Have an idea? Let’s talk about it.', desc = 'Tell us what you want to build. We reply within one working day with a clear next step.' }: {
  title?: string; desc?: string;
}) {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-secondary p-10 md:p-16 text-primary-foreground shadow-xl">
        <div className="relative max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h2>
          <p className="mt-4 text-lg text-primary-foreground/85">{desc}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-xl bg-background px-6 font-semibold text-foreground hover:bg-background/90">
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl border border-primary-foreground/40 px-6 font-semibold hover:bg-primary-foreground/10">
              <MessageCircle className="h-5 w-5" /> Book a Free Consultation
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
