import { Helmet } from 'react-helmet-async';
import { Target, Eye, Handshake } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, SectionHead, CTABand } from '@/components/agency/ui';

const VALUES = [
  { icon: Target, title: 'Mission', desc: 'Give businesses, schools and communities software that is reliable, affordable and easy to use every day.' },
  { icon: Eye, title: 'Vision', desc: 'Become a trusted technology partner for serious organisations in India and beyond.' },
  { icon: Handshake, title: 'Approach', desc: 'Understand the work first, then design the product, then build it in short, visible steps.' },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About GoOne Technologies</title>
        <meta name="description" content="GoOne Technologies is a software development company building web, mobile, SaaS and automation products from Tamil Nadu, India." />
        <link rel="canonical" href={`${COMPANY.website}/about`} />
      </Helmet>
      <PageHero
        eyebrow="About us"
        title={<>We are <span className="text-gradient">GoOne Technologies</span>.</>}
        desc="A software development and digital transformation company. We build products for businesses and schools, and we run our own consumer and business app, GoOne."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border bg-card p-8 shadow-sm">
              <v.icon className="mb-5 h-8 w-8 text-primary" />
              <h2 className="text-xl font-bold">{v.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="border-y bg-muted/30">
        <SectionHead eyebrow="Our promise" title="Software you can trust with real work" desc="We write clear requirements, keep the code maintainable, document what we build and stay available after launch. If a project is not a good fit, we will say so." />
        <p className="text-sm text-muted-foreground">Based in {COMPANY.location}. Working with clients across India and internationally.</p>
      </Section>
      <Section>
        <SectionHead eyebrow="Careers" title="Want to build serious software with us?" desc="We are always interested in engineers and designers who care about quality and clear communication." />
        <a href="/careers" className="font-semibold text-primary hover:underline">View open roles →</a>
      </Section>
      <CTABand />
    </>
  );
}
