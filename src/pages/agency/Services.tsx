import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, CTABand, ButtonLink } from '@/components/agency/ui';

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services | GoOne Technologies</title>
        <meta name="description" content="Custom software, web and mobile apps, SaaS, school ERP, AI automation, WhatsApp and voice call automation, APIs, cloud and support from GoOne Technologies." />
        <link rel="canonical" href={`${COMPANY.website}/services`} />
      </Helmet>
      <PageHero
        eyebrow="Services"
        title={<>Everything you need to build and run <span className="text-gradient">modern software</span>.</>}
        desc="Pick one service or bring us the whole problem. We scope the work with you and recommend the simplest approach that will hold up as you grow."
      >
        <ButtonLink to="/contact">Start Your Project</ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article id={s.slug} key={s.slug} className="scroll-mt-28 flex flex-col rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-5 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><s.icon className="h-6 w-6" /></span>
                <h2 className="text-xl font-bold">{s.title}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">{s.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p}</li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="font-semibold text-primary hover:underline">
                  Discuss this service →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  );
}
