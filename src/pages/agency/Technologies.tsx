import { Helmet } from 'react-helmet-async';
import { TECH_GROUPS } from '@/lib/agency';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, SectionHead, CTABand } from '@/components/agency/ui';

export default function Technologies() {
  return (
    <>
      <Helmet>
        <title>Technology Stack | GoOne Technologies</title>
        <meta name="description" content="The modern, maintainable stack GoOne Technologies uses: React, TypeScript, Tailwind, Framer Motion, Node.js, PostgreSQL, cloud and messaging APIs." />
        <link rel="canonical" href={`${COMPANY.website}/technologies`} />
      </Helmet>
      <PageHero
        eyebrow="Technologies"
        title={<>Modern tools, chosen for <span className="text-gradient">long-term maintenance</span>.</>}
        desc="We pick technology for your team and your users, not for trends. Every stack comes with tests, documentation and a plan for future developers."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECH_GROUPS.map((g) => (
            <div key={g.group} className="rounded-2xl border bg-card p-7 shadow-sm">
              <h2 className="text-lg font-bold">{g.group}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="rounded-lg bg-muted px-3 py-1.5 text-sm font-medium">{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section className="border-t bg-muted/30">
        <SectionHead eyebrow="Quality standards" title="How every project is built" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {['Responsive on phones, tablets and desktops', 'Fast loading and performance budgets', 'SEO-friendly pages and accessible markup', 'Secure forms, role-based access and encrypted data in transit'].map((q) => (
            <div key={q} className="rounded-2xl border bg-background p-6 text-sm font-medium shadow-sm">{q}</div>
          ))}
        </div>
      </Section>
      <CTABand />
    </>
  );
}
