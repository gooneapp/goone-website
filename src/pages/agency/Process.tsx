import { Helmet } from 'react-helmet-async';
import { PROCESS_STEPS } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, CTABand } from '@/components/agency/ui';

const DELIVERABLES = [
  'Discovery', 'Design', 'Development', 'Testing', 'Deployment', 'Support',
];

export default function Process() {
  return (
    <>
      <Helmet>
        <title>Our Process | GoOne Technologies</title>
        <meta name="description" content="How GoOne Technologies works: discovery, design, development, testing, deployment and support, with clear scope and working demos." />
        <link rel="canonical" href={`${COMPANY.website}/process`} />
      </Helmet>
      <PageHero
        eyebrow="Our process"
        title={<>A clear path from <span className="text-gradient">idea to launch</span>.</>}
        desc="You always know what is happening, what it costs and what comes next. No surprises, no long silences."
      />
      <Section>
        <ol className="relative space-y-8 border-l-2 border-primary/20 pl-8 md:pl-12">
          {PROCESS_STEPS.map((p, i) => (
            <li key={p.title} className="relative">
              <span className="absolute -left-[46px] flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground md:-left-[62px]">{i + 1}</span>
              <div className="rounded-2xl border bg-card p-7 shadow-sm">
                <h2 className="text-xl font-bold">{p.title}</h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="border-t bg-muted/30">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">What you receive</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">Every phase ends with a written deliverable you can review, so you always know what you have approved.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {DELIVERABLES.map((d) => (
              <li key={d} className="rounded-xl border bg-background px-5 py-4 font-medium shadow-sm">{d} sign-off document</li>
            ))}
          </ul>
        </div>
      </Section>
      <CTABand title="Ready to start with discovery?" desc="Book a free consultation. We will tell you honestly whether we are the right fit." />
    </>
  );
}
