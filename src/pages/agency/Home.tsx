import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, PROCESS_STEPS, PROJECTS } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { Section, SectionHead, ButtonLink, WhatsAppButton, CTABand } from '@/components/agency/ui';

const WHY = [
  'Senior engineers on every project, from discovery to deployment',
  'Fixed scope agreed in writing before work starts',
  'Working demos every sprint, so you see progress early',
  'Built for real users: low-end phones, slow networks, Tamil and English',
];

export default function Home() {
  const featured = PROJECTS[0];
  return (
    <>
      <Helmet>
        <title>GoOne Technologies | Custom Software, Web & Mobile Apps, SaaS</title>
        <meta name="description" content="GoOne Technologies builds custom software, web and mobile apps, SaaS products, school ERP systems, AI automation and WhatsApp & voice automation." />
        <link rel="canonical" href={`${COMPANY.website}/`} />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-36">
        <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 rounded-full bg-primary/20 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/5 h-96 w-96 rounded-full bg-secondary/20 blur-[140px]" />
        <div className="container relative">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
            <span className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Software development & digital transformation
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]">
              Software that <span className="text-gradient">runs your business</span>, not the other way round.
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
        </div>
      </section>

      {/* Services strip */}
      <Section className="border-y bg-muted/30">
        <SectionHead eyebrow="What we build" title="One partner for the whole product journey" desc="From the first idea to a live product, with support after launch." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.slice(0, 8).map((s) => (
            <Link key={s.slug} to="/services" className="group rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-primary/40">
              <s.icon className="mb-4 h-7 w-7 text-primary" />
              <h3 className="font-bold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink to="/services" variant="outline">See all services <ArrowRight className="h-4 w-4" /></ButtonLink>
        </div>
      </Section>

      {/* Featured project */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Featured work</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{featured.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{featured.summary}</p>
            <span className="mt-4 inline-flex rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary ring-1 ring-secondary/30">
              Design concept · not a production deployment
            </span>
            <ul className="mt-6 space-y-3">
              {featured.modules.slice(0, 6).map((m) => (
                <li key={m} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />{m}</li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink to={`/work/${featured.slug}`} variant="outline">View the case study <ArrowRight className="h-4 w-4" /></ButtonLink>
            </div>
          </div>
          <div className="relative rounded-3xl border bg-gradient-to-br from-primary/10 to-secondary/10 p-6 md:p-8 shadow-xl">
            <div className="rounded-2xl border bg-background p-4 shadow-inner">
              <iframe
                src={featured.demoUrl}
                title="School ERP design concept preview"
                className="h-[420px] w-full rounded-xl border-0 bg-background"
                sandbox="allow-scripts allow-same-origin"
                loading="lazy"
              />
            </div>
          </div>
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
        <div className="grid gap-5 md:grid-cols-3">
          {PROCESS_STEPS.map((p, i) => (
            <div key={p.title} className="rounded-2xl border bg-card p-6 shadow-sm">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">{i + 1}</span>
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/process" className="font-semibold text-primary hover:underline">See the full process →</Link>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
