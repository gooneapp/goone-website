import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, AlertTriangle } from 'lucide-react';
import { getProject } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, CTABand, ButtonLink } from '@/components/agency/ui';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <Section>
        <h1 className="text-3xl font-bold">Case study not found</h1>
        <Link to="/work" className="mt-6 inline-block font-semibold text-primary">← Back to our work</Link>
      </Section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{project.title} | Case Study | GoOne Technologies</title>
        <meta name="description" content={project.summary} />
        <link rel="canonical" href={`${COMPANY.website}/work/${project.slug}`} />
      </Helmet>

      <PageHero eyebrow={project.category} title={project.title} desc={project.summary}>
        <span className="inline-flex items-center gap-2 rounded-xl border border-secondary/40 bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
          <AlertTriangle className="h-4 w-4" /> {project.status}: not a live client deployment
        </span>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-bold">The problem</h2>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Our approach</h2>
              <ul className="mt-4 space-y-4">
                {project.solution.map((s) => (
                  <li key={s} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" /><span>{s}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Key capabilities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li key={h} className="rounded-xl border bg-card p-4 text-sm">{h}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h3 className="font-bold">Modules</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {project.modules.map((m) => <li key={m}>• {m}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h3 className="font-bold">Technology</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span key={t} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">{t}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {project.demoUrl && (
        <Section id="preview" className="border-t bg-muted/30">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Interactive design preview</h2>
              <p className="mt-2 text-sm text-muted-foreground">Sample data only. Used to show layout and flows.</p>
            </div>
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              Open full screen <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border bg-background shadow-xl">
            <iframe
              src={project.demoUrl}
              title={`${project.title} design preview`}
              className="h-[80vh] min-h-[600px] w-full border-0"
              sandbox="allow-scripts allow-same-origin"
              loading="lazy"
            />
          </div>
        </Section>
      )}

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border bg-card p-8">
          <div>
            <p className="text-lg font-semibold">Need something similar for your organisation?</p>
            <p className="text-muted-foreground">We start with a short discovery call to understand your workflow.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={`/contact?service=${encodeURIComponent('School ERP & Management Systems')}`}>Discuss a similar project <ArrowRight className="h-4 w-4" /></ButtonLink>
            <Link to="/work" className="inline-flex h-12 items-center gap-2 rounded-xl border px-6 font-semibold hover:bg-muted"><ArrowLeft className="h-4 w-4" /> All work</Link>
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
