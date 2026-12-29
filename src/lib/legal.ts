/**
 * The registered business behind Reach My Ads, in one place so the footer,
 * About page, Privacy Policy, Terms and Data deletion page can never disagree.
 *
 * Meta Business Verification compares the legal name and address on the site
 * with the firm's registration papers, so these must match them word for word.
 */

/** Legal name exactly as on the Form C registration certificate. */
export const LEGAL_NAME = 'REACH MY ADS';

/** The kind of entity, as it should read in a sentence. */
export const ENTITY_TYPE = 'a registered partnership firm';

export const REGISTRATION = {
  number: '4645/2026',
  registrar: 'Registrar of Firms, Kerala',
  act: 'Indian Partnership Act, 1932',
} as const;

/** One line for footers: "REACH MY ADS, a registered partnership firm (Reg. No. 4645/2026, Registrar of Firms, Kerala)". */
export const LEGAL_LINE = `${LEGAL_NAME}, ${ENTITY_TYPE} (Reg. No. ${REGISTRATION.number}, ${REGISTRATION.registrar})`;

/**
 * Registered address, one line per entry.
 *
 * TODO(confirm address): this is the address the site already showed. Check
 * it against the firm's registration papers and change these lines if the
 * papers word it differently.
 */
export const REGISTERED_ADDRESS_LINES = [
  'Rajagiri ORBIIT',
  '7th Floor, KE Block Extension',
  'Rajagiri School of Engineering & Technology',
  'Kakkanad, Kerala 682039, India',
] as const;

export const REGISTERED_ADDRESS = REGISTERED_ADDRESS_LINES.join(', ');

/** Business contact email, also used for privacy and data deletion requests. */
export const CONTACT_EMAIL = 'team@reachmyads.com';

/** Courts that hear disputes under the Terms. */
export const JURISDICTION = 'Ernakulam, Kerala';

/** Effective date of the current Privacy Policy, Terms and Data deletion page. */
export const LEGAL_EFFECTIVE_DATE = '2026-12-29';
export const LEGAL_EFFECTIVE_DATE_LABEL = 'December 29, 2026';

/** How quickly we answer and finish a data deletion request. */
export const DELETION_TIMES = {
  confirmWorkingDays: 3,
  completeDays: 30,
} as const;

/**
 * Where customers and Meta's reviewers sign in to the product. Set
 * NEXT_PUBLIC_APP_SIGN_IN_URL in Vercel (for example the web app's login page);
 * the header shows a "Sign in" link only while it is set.
 */
export const APP_SIGN_IN_URL = process.env.NEXT_PUBLIC_APP_SIGN_IN_URL || '';
