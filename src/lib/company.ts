// Central business details for GoOne Technologies.
// Change values here and every page, footer and enquiry link updates.

export const COMPANY = {
  name: 'GoOne Technologies',
  shortName: 'GoOne',
  tagline: 'We build software that runs your business.',
  email: 'tamilarasan@goone.tech',
  website: 'https://goone.tech',
  // TODO: confirm the business WhatsApp number (digits only, with country code).
  // Currently the number already used on the site.
  whatsappNumber: '916374127764',
  location: 'Tamil Nadu, India',
  instagram: 'https://instagram.com/_go_one_',
} as const;

export const SERVICE_OPTIONS = [
  'Custom Software Development',
  'Web Application Development',
  'Mobile Application Development',
  'SaaS Product Development',
  'School ERP & Management Systems',
  'AI-Powered Business Automation',
  'WhatsApp & Voice Call Automation',
  'API Development & Integrations',
  'Database & Cloud Solutions',
  'UI/UX Design & Product Development',
  'Maintenance & Technical Support',
  'Not sure yet',
] as const;

export function whatsappLink(message = 'Hi GoOne, I would like to discuss a project.') {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject = 'Project enquiry', body = '') {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
