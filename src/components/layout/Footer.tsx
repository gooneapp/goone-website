import { Link } from 'react-router-dom';
import { COMPANY } from '@/lib/company';

const COLS = [
  { title: 'Services', links: [
    { to: '/services', label: 'All services' },
    { to: '/services#school-erp', label: 'School ERP' },
    { to: '/services#web-applications', label: 'Web applications' },
    { to: '/services#whatsapp-voice', label: 'WhatsApp & voice automation' },
  ] },
  { title: 'Company', links: [
    { to: '/about', label: 'About us' },
    { to: '/process', label: 'Our process' },
    { to: '/technologies', label: 'Technologies' },
    { to: '/careers', label: 'Careers' },
  ] },
  { title: 'Work', links: [
    { to: '/work', label: 'Our work' },
    { to: '/work/school-erp', label: 'School ERP case study' },
    { to: '/solutions', label: 'Industry solutions' },
  ] },
  { title: 'Legal & help', links: [
    { to: '/faq', label: 'FAQ' },
    { to: '/privacy-policy', label: 'Privacy policy' },
    { to: '/terms-conditions', label: 'Terms & conditions' },
    { to: '/download-app', label: 'Download the GoOne app' },
  ] },
];

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link to="/" className="text-xl font-extrabold tracking-tight">GoOne<span className="text-primary">.</span> Technologies</Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{COMPANY.tagline}</p>
            <div className="mt-5 space-y-1.5 text-sm text-muted-foreground">
              <p>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-primary">{COMPANY.email}</a>
              </p>
              <p>{COMPANY.location}</p>
              <p>
                <a href={COMPANY.instagram} target="_blank" rel="noreferrer" className="hover:text-primary">Instagram</a>
              </p>
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className="mb-4 text-sm font-semibold">{c.title}</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {c.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="hover:text-primary">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t pt-8 text-sm text-muted-foreground md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
          <span>Case studies marked “Design concept” are not live client deployments.</span>
        </div>
      </div>
    </footer>
  );
}
