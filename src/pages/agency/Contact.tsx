import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';
import { Mail, MessageCircle, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY, SERVICE_OPTIONS, mailtoLink, whatsappLink } from '@/lib/company';
import { PageHero, Section } from '@/components/agency/ui';

const BUDGETS = ['Under ₹1 lakh', '₹1–5 lakh', '₹5–15 lakh', '₹15 lakh+', 'Not decided yet'];

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^[+\d\s()-]{7,20}$/.test(v), 'Please enter a valid phone number'),
  company: z.string().trim().max(120).optional(),
  service: z.enum(SERVICE_OPTIONS, { errorMap: () => ({ message: 'Please choose a service' }) }),
  budget: z.string().optional(),
  message: z.string().trim().min(20, 'Please tell us a little more (at least 20 characters)').max(3000),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const [params] = useSearchParams();
  const preset = params.get('service') || '';
  const initialService = (SERVICE_OPTIONS as readonly string[]).includes(preset) ? preset : undefined;
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: initialService as FormData['service'], budget: '' },
  });

  const onSubmit = async (data: FormData) => {
    if (data.website) return; // bot caught by honeypot
    setStatus('sending');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'https://api.goone.tech/api/v1';
      const { website: _ignored, ...payload } = data;
      const res = await fetch(`${apiUrl}/contact/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, source: 'goone-technologies-website' }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus('success');
      reset();
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const inputCls = (hasError: boolean) =>
    `h-12 w-full rounded-xl border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15 ${hasError ? 'border-destructive' : ''}`;

  return (
    <>
      <Helmet>
        <title>Contact | Start Your Project | GoOne Technologies</title>
        <meta name="description" content="Start your software project with GoOne Technologies. Send an enquiry, WhatsApp us, or email tamilarasan@goone.tech for a free consultation." />
        <link rel="canonical" href={`${COMPANY.website}/contact`} />
      </Helmet>

      <PageHero
        eyebrow="Contact"
        title={<>Let’s discuss <span className="text-gradient">your project</span>.</>}
        desc="Tell us what you want to build. We reply within one working day with a short plan and the next step."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <MessageCircle className="h-7 w-7 text-[#25D366]" />
              <div><p className="font-bold">WhatsApp</p><p className="text-sm text-muted-foreground">Fastest for quick questions</p></div>
            </a>
            <a href={mailtoLink('Project enquiry')} className="flex items-center gap-4 rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <Mail className="h-7 w-7 text-primary" />
              <div><p className="font-bold">{COMPANY.email}</p><p className="text-sm text-muted-foreground">For proposals and documents</p></div>
            </a>
            <div className="rounded-2xl border bg-muted/40 p-6 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">What happens next</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                <li>We review your enquiry and reply within one working day.</li>
                <li>A short discovery call to understand the goals and users.</li>
                <li>A written proposal with scope, timeline and fixed price options.</li>
              </ol>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm lg:col-span-3">
            {status === 'success' ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-primary" />
                <h2 className="text-2xl font-bold">Thank you. Your enquiry is in.</h2>
                <p className="text-muted-foreground">We will reply within one working day. For anything urgent, message us on WhatsApp.</p>
                <button onClick={() => setStatus('idle')} className="font-semibold text-primary hover:underline">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="name">Name *</label>
                  <input id="name" className={inputCls(!!errors.name)} autoComplete="name" {...register('name')} />
                  {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="email">Email *</label>
                  <input id="email" type="email" className={inputCls(!!errors.email)} autoComplete="email" {...register('email')} />
                  {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="phone">Phone / WhatsApp</label>
                  <input id="phone" type="tel" className={inputCls(!!errors.phone)} autoComplete="tel" {...register('phone')} />
                  {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="company">Organisation</label>
                  <input id="company" className={inputCls(!!errors.company)} autoComplete="organization" {...register('company')} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="service">Service *</label>
                  <select id="service" className={inputCls(!!errors.service)} {...register('service')}>
                    <option value="">Choose a service</option>
                    {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service.message}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="budget">Budget range</label>
                  <select id="budget" className={inputCls(false)} {...register('budget')}>
                    <option value="">Prefer not to say</option>
                    {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold" htmlFor="message">Tell us about your project *</label>
                  <textarea id="message" rows={5} className={`${inputCls(!!errors.message)} h-auto py-3`} placeholder="What problem are you solving, who will use it, and when do you need it?" {...register('message')} />
                  {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
                </div>
                {/* Honeypot: hidden from people, filled in only by bots */}
                <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label>Website <input tabIndex={-1} autoComplete="off" {...register('website')} /></label>
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-8 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary/90 disabled:opacity-60"
                  >
                    {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
                    Start Your Project
                  </button>
                  <p className="text-xs text-muted-foreground">We only use your details to reply to your enquiry.</p>
                </div>
                {status === 'error' && (
                  <div className="sm:col-span-2 flex items-start gap-3 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>
                      We could not send your enquiry just now. Please try again, or <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
                    </span>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
