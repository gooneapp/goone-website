import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { PageHero, Section, CTABand } from '@/components/agency/ui';
import { GraduationCap, Store, HeartPulse, Truck } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: GraduationCap,
    industry: 'Education',
    title: 'School & college management',
    desc: 'Attendance, academic records, exams, fees, homework and parent communication in one system, with WhatsApp and voice alerts.',
    link: '/work/school-erp',
    linkLabel: 'See the school ERP concept',
  },
  {
    icon: Store,
    industry: 'Retail & distribution',
    title: 'Business operations & communities',
    desc: 'Software for traders, distributors and local communities: orders, customers, notifications and simple mobile apps for everyday use.',
    link: '/download-app',
    linkLabel: 'See GoOne, our own app',
  },
  {
    icon: HeartPulse,
    industry: 'Clinics & services',
    title: 'Appointments & patient communication',
    desc: 'Booking, reminders, records and follow-up messages for clinics, labs and service businesses.',
    link: '/contact?service=Custom%20Software%20Development',
    linkLabel: 'Discuss your requirement',
  },
  {
    icon: Truck,
    industry: 'Logistics & delivery',
    title: 'Dispatch & field operations',
    desc: 'Route and delivery tracking, driver apps, proof of delivery and automated customer updates.',
    link: '/contact?service=Custom%20Software%20Development',
    linkLabel: 'Discuss your requirement',
  },
];

export default function Solutions() {
  return (
    <>
      <Helmet>
        <title>Industry Solutions | GoOne Technologies</title>
        <meta name="description" content="Industry-specific software from GoOne Technologies: education, retail and distribution, clinics and services, logistics and delivery." />
        <link rel="canonical" href={`${COMPANY.website}/solutions`} />
      </Helmet>
      <PageHero
        eyebrow="Solutions"
        title={<>Software shaped around <span className="text-gradient">your industry</span>.</>}
        desc="We bring experience from the real work of each sector: who uses the system, what they need on a phone, and what must never break."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {SOLUTIONS.map((s) => (
            <div key={s.industry} className="flex flex-col rounded-2xl border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><s.icon className="h-6 w-6" /></span>
                <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{s.industry}</span>
              </div>
              <h2 className="text-2xl font-bold">{s.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
              <div className="mt-auto pt-6">
                <Link to={s.link} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                  {s.linkLabel} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Don’t see your industry? Tell us about it. Most business software follows the same patterns: people, records, approvals and messages.
        </p>
      </Section>
      <CTABand title="Tell us your industry and the problem." />
    </>
  );
}
