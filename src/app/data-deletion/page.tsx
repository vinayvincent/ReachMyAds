import type { Metadata } from 'next';
import { SEOHead } from '@/components/SEOHead';
import { legalPageGraph, SITE_URL } from '@/lib/structured-data';
import {
  CONTACT_EMAIL,
  DELETION_TIMES,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_EFFECTIVE_DATE_LABEL,
  LEGAL_NAME,
  REGISTERED_ADDRESS,
} from '@/lib/legal';

const TITLE = 'Data Deletion';
const DESCRIPTION =
  'How to ask Reach My Ads to delete your account and data, what we delete and keep, how to remove our access to Facebook, Instagram, WhatsApp, Google and Shopify, and how long it takes.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/data-deletion' },
  openGraph: {
    title: `${TITLE} | Reach My Ads`,
    description: DESCRIPTION,
    url: `${SITE_URL}/data-deletion`,
    siteName: 'Reach My Ads',
    locale: 'en_IN',
    type: 'website',
  },
};

const DELETED = [
  'Your account and profile details',
  'The leads, contacts and conversation records stored in your ReachMyAds CRM and WhatsApp inbox',
  'Campaign and reporting data we copied from Meta (Facebook and Instagram), Google, YouTube, LinkedIn or Shopify',
  'Your WhatsApp Business account details, message templates and message history held by ReachMyAds',
  'The access tokens that let ReachMyAds connect to those accounts',
];

const REMOVE_ACCESS = [
  {
    platform: 'Facebook and Instagram',
    steps: 'In Facebook, go to Settings, then Business Integrations, and remove Reach My Ads.',
  },
  {
    platform: 'WhatsApp',
    steps: 'Remove Reach My Ads in WhatsApp Manager, or email us and we will disconnect your number.',
  },
  {
    platform: 'Google and YouTube',
    steps:
      'Open your Google Account, then Security, then Third-party apps with account access, and remove Reach My Ads.',
  },
  {
    platform: 'Shopify',
    steps: 'In your Shopify admin, go to Apps and uninstall Reach My Ads.',
  },
];

const linkClass =
  'text-accent-600 dark:text-accent-400 font-semibold hover:underline underline-offset-2';
const cardClass = 'rounded-xl border border-line bg-surface p-6 md:p-8';
const headingClass = 'text-[18px] font-bold text-slate-900 dark:text-white leading-snug';
const bodyClass = 'mt-4 space-y-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400';

export default function DataDeletionPage() {
  return (
    <div className="min-h-screen">
      <SEOHead
        structuredData={legalPageGraph({
          path: '/data-deletion',
          name: TITLE,
          description: DESCRIPTION,
          dateModified: LEGAL_EFFECTIVE_DATE,
        })}
      />

      <section className="relative overflow-hidden py-24 bg-canvas-soft border-b border-line">
        <div className="relative mx-auto max-w-[900px] px-6 text-center">
          <p className="eyebrow mb-4">Your data</p>
          <h1 className="mb-4 text-[clamp(2.8rem,7vw,5rem)] h-display text-slate-900 dark:text-white">
            Data <span className="text-accent">deletion</span>
          </h1>
          <div className="mb-6 flex items-center justify-center gap-3 text-[14px] text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">{LEGAL_NAME}</span>
            <span className="h-1 w-1 rounded-full bg-slate-400" />
            <span>Last updated: {LEGAL_EFFECTIVE_DATE_LABEL}</span>
          </div>
          <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-slate-600 dark:text-slate-400">
            You can ask us to delete your Reach My Ads account and the data we hold about you at any
            time.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[900px] space-y-6 px-6 py-16">
        <section id="how-to-ask" aria-labelledby="heading-how-to-ask" className={cardClass}>
          <h2 id="heading-how-to-ask" className={headingClass}>
            How to ask
          </h2>
          <div className={bodyClass}>
            <p>
              Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}?subject=Data%20deletion%20request`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              from the email address on your account, with the subject &ldquo;Data deletion
              request&rdquo;. Tell us the business name on the account. If you only shared your
              details through our enquiry form, the same email works.
            </p>
            <p>
              Agencies can ask us to delete the data of one client they manage, or of their whole
              account. Tell us which.
            </p>
          </div>
        </section>

        <section id="what-we-delete" aria-labelledby="heading-what-we-delete" className={cardClass}>
          <h2 id="heading-what-we-delete" className={headingClass}>
            What we delete
          </h2>
          <ul className={`${bodyClass} list-disc pl-5`}>
            {DELETED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="what-we-keep" aria-labelledby="heading-what-we-keep" className={cardClass}>
          <h2 id="heading-what-we-keep" className={headingClass}>
            What we keep
          </h2>
          <div className={bodyClass}>
            <p>
              We keep only what Indian tax law requires us to keep: invoices, credit notes, payment
              records and billing details, for 8 years. Copies in our backups expire within 30 days
              of the deletion.
            </p>
            <p>
              Your ad accounts, ads and ad history stay with Meta, Google, LinkedIn and Shopify. They
              belong to you, and deleting your Reach My Ads account does not delete them.
            </p>
          </div>
        </section>

        <section id="remove-access" aria-labelledby="heading-remove-access" className={cardClass}>
          <h2 id="heading-remove-access" className={headingClass}>
            Removing our access yourself
          </h2>
          <ul className={`${bodyClass} list-disc pl-5`}>
            {REMOVE_ACCESS.map((row) => (
              <li key={row.platform}>
                <strong className="text-slate-800 dark:text-slate-200">{row.platform}:</strong>{' '}
                {row.steps}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-slate-500 dark:text-slate-400">
            Removing our access stops new data reaching us. To delete what we already hold, also
            email us as described above.
          </p>
        </section>

        <section id="how-long" aria-labelledby="heading-how-long" className={cardClass}>
          <h2 id="heading-how-long" className={headingClass}>
            How long it takes
          </h2>
          <div className={bodyClass}>
            <p>
              We confirm your request by email within {DELETION_TIMES.confirmWorkingDays} working
              days and finish the deletion within {DELETION_TIMES.completeDays} days. If you have an
              active subscription, we cancel it first, because the deletion runs once it is
              cancelled. We email you again when it is done.
            </p>
          </div>
        </section>

        <section id="contact" aria-labelledby="heading-contact" className={cardClass}>
          <h2 id="heading-contact" className={headingClass}>
            Contact
          </h2>
          <div className={bodyClass}>
            <p>
              <strong className="text-slate-800 dark:text-slate-200">{LEGAL_NAME}</strong>,{' '}
              {REGISTERED_ADDRESS}.
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              More about how we handle your data is in our{' '}
              <a href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
