import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, CheckCircle2, LayoutDashboard, Users, Phone, MessageSquare, BarChart3, ShieldCheck, Code2, MessageCircle } from 'lucide-react';
import { SERVICES, PROCESS_STEPS, PROJECTS } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { Section, SectionHead, ButtonLink, WhatsAppButton, CTABand } from '@/components/agency/ui';
import { TiltCard, FloatingCard, StaggerGroup, StaggerItem } from '@/components/agency/motion';

const WHY = [
  'Senior engineers on every project, from discovery to deployment',
  'Fixed scope agreed in writing before work starts',
  'Working demos every sprint, so you see progress early',
  'Built for real users: low-end phones, slow networks, Tamil and English',
];

export default function Home() {
  const featured = PROJECTS[0];
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  return (
    <>
      <Helmet>
        <title>GoOne Technologies | Custom Software, Web & Mobile Apps, SaaS</title>
        <meta name="description" content="GoOne Technologies builds custom software, web and mobile apps, SaaS products, school ERP systems, AI automation and WhatsApp & voice automation." />
        <link rel="canonical" href={`${COMPANY.website}/`} />
      </Helmet>

      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden mesh-bg pt-20 pb-24 md:pt-32 md:pb-36">
        <div className="pointer-events-none absolute inset-0 grid-fade opacity-60" />
        <motion.div style={{ y: heroY }} className="container relative grid items-center gap-16 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Software development & digital transformation
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]">
              Software that <span className="text-shine">runs your business</span>, not the other way round.
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
              GoOne Technologies designs and builds web apps, mobile apps, SaaS products and automation for businesses and schools. Clear scope, honest timelines and software people enjoy using.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/contact">Start Your Project <ArrowRight className="h-4 w-4" /></ButtonLink>
              <WhatsAppButton message="Hi GoOne, I would like to book a free consultation.">Book a Free Consultation</WhatsAppButton>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Looking for the GoOne app? <Link to="/download-app" className="font-semibold text-primary hover:underline">Download it here</Link>.
            </p>
          </motion.div>

          {/* Hero visual: tilt panel with floating UI cards (desktop) */}
          <div className="relative mx-auto hidden w-full max-w-lg lg:block">
            <TiltCard max={7}>
              <div className="relative rounded-3xl border bg-card/80 p-6 shadow-2xl backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-destructive/70" />
                    <span className="h-3 w-3 rounded-full bg-secondary/70" />
                    <span className="h-3 w-3 rounded-full bg-primary/70" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">Illustrative dashboard</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { l: 'Attendance', w: 88 }, { l: 'Fees', w: 64 }, { l: 'Results', w: 76 },
                  ].map((b) => (
                    <div key={b.l} className="rounded-xl bg-muted/60 p-3">
                      <p className="text-[11px] text-muted-foreground">{b.l}</p>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-background">
                        <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${b.w}%` }} transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-3">
                  {['Automated attendance alerts', 'WhatsApp template sent', 'Voice callback requested'].map((t, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.2, duration: 0.5 }}
                      className="flex items-center gap-3 rounded-xl border bg-background px-4 py-3 text-sm"
                    >
                      <span className="h-2 w-2 rounded-full bg-primary" /> {t}
                    </motion.div>
                  ))}
                </div>
              </div>
            </TiltCard>

            <FloatingCard className="absolute -left-10 top-10 px-4 py-3" delay={0.6} duration={5}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Code2 className="h-5 w-5" /></span>
                <div><p className="text-xs font-semibold">Web app</p><p className="text-[11px] text-muted-foreground">React + TypeScript</p></div>
              </div>
            </FloatingCard>
            <FloatingCard className="absolute -right-6 bottom-8 px-4 py-3" delay={1} duration={7} distance={16}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#128C3E]"><MessageCircle className="h-5 w-5" /></span>
                <div><p className="text-xs font-semibold">WhatsApp automation</p><p className="text-[11px] text-muted-foreground">Approved templates</p></div>
              </div>
            </FloatingCard>
          </div>
        </motion.div>
      </section>

      {/* Services strip */}
      <Section className="border-y bg-muted/30">
        <SectionHead eyebrow="What we build" title="One partner for the whole product journey" desc="From the first idea to a live product, with support after launch." />
        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.slice(0, 8).map((s) => (
            <StaggerItem key={s.slug} className="h-full">
              <Link to="/services" className="group block h-full rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-primary/40">
                <s.icon className="mb-4 h-7 w-7 text-primary transition-transform group-hover:scale-110" />
                <h3 className="font-bold leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-10 text-center">
          <ButtonLink to="/services" variant="outline">See all services <ArrowRight className="h-4 w-4" /></ButtonLink>
        </div>
      </Section>

      {/* Featured project */}
      <Section>
        <SectionHead
          eyebrow="Featured work"
          title={featured.title}
          desc={featured.summary}
        />
        <span className="-mt-6 mb-12 inline-flex rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary ring-1 ring-secondary/30">
          Design concept · not a production deployment
        </span>
        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: LayoutDashboard, t: 'Admin dashboard', d: 'Students, attendance, fees and reports in one office console.' },
            { icon: Users, t: 'Teacher & parent apps', d: 'Mobile screens for marking attendance and staying informed.' },
            { icon: Phone, t: 'Automated voice calls', d: 'Tamil and English calls with keypad responses and callbacks.' },
            { icon: MessageSquare, t: 'WhatsApp messaging', d: 'Approved templates for holidays, fee reminders and results.' },
            { icon: BarChart3, t: 'Reports & analytics', d: 'Attendance, performance and reach by channel, exportable.' },
            { icon: ShieldCheck, t: 'Role-based access', d: 'Super admin, office, class teacher, subject teacher and accountant roles.' },
          ].map((f) => (
            <StaggerItem key={f.t} className="h-full">
              <div className="h-full rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <f.icon className="mb-4 h-7 w-7 text-primary" />
                <h3 className="font-bold">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink to={`/work/${featured.slug}`}>View the case study <ArrowRight className="h-4 w-4" /></ButtonLink>
          <Link to={`/work/${featured.slug}#preview`} className="font-semibold text-primary hover:underline">Open the interactive preview →</Link>
        </div>
      </Section>

      {/* Why GoOne */}
      <Section className="bg-muted/30 border-y">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Why GoOne" title="A serious technology partner, from the first call" desc="We think like a product team: we ask about the business problem before we talk about technology." />
          <ul className="space-y-5 self-center">
            {WHY.map((w) => (
              <li key={w} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" />
                <span className="font-medium">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Process preview */}
      <Section>
        <SectionHead eyebrow="How we work" title="A clear, six-step engagement" />
        <StaggerGroup className="grid gap-5 md:grid-cols-3">
          {PROCESS_STEPS.map((p, i) => (
            <StaggerItem key={p.title} className="h-full">
              <div className="h-full rounded-2xl border bg-card p-6 shadow-sm">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">{i + 1}</span>
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-10 text-center">
          <Link to="/process" className="font-semibold text-primary hover:underline">See the full process →</Link>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
