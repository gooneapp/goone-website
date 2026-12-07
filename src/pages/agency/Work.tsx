import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, CTABand } from '@/components/agency/ui';

export default function Work() {
  return (
    <>
      <Helmet>
        <title>Our Work & Case Studies | GoOne Technologies</title>
        <meta name="description" content="Projects and product showcases from GoOne Technologies, with the business problem, the solution and the status of each project." />
        <link rel="canonical" href={`${COMPANY.website}/work`} />
      </Helmet>
      <PageHero
        eyebrow="Our work"
        title={<>Products we have designed and <span className="text-gradient">built</span>.</>}
        desc="Each project states its status clearly. Design concepts and prototypes are not presented as live client deployments."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <Link key={p.slug} to={`/work/${p.slug}`} className="group flex flex-col rounded-2xl border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary/40">
              <span className="mb-4 w-fit rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">{p.status}</span>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{p.category}</p>
              <h2 className="mt-2 text-2xl font-bold group-hover:text-primary transition-colors">{p.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-primary">
                Read the case study <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Client projects will be listed here once the client has approved the case study.
        </p>
      </Section>
      <CTABand />
    </>
  );
}
