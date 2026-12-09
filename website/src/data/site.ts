/**
 * Site-wide settings. This is the ONE place to fill in real details.
 *
 * Rule: leave a value empty rather than invent it. Empty values are handled
 * gracefully on the page (the matching link or block is not shown, or a
 * neutral "to be added" note appears instead).
 */

export interface SocialLink {
  label: string; // e.g. 'LinkedIn'
  href: string; // full https:// URL of a real, existing account
}

export interface TeamMember {
  name: string;
  role: string;
  note?: string;
}

export const site = {
  name: 'Agrilens',
  title: 'Agrilens: check a crop leaf for disease from one photo',
  description:
    'Agrilens uses AI image analysis to help growers spot possible crop diseases from a single leaf photo, right in the browser. Starting with potato and greenhouse tomato in Latvia.',
  tagline: 'A first opinion on crop disease, from one leaf photo.',

  /**
   * Public contact address for growers, cooperatives and partners.
   * TODO(Marc): add a real address, e.g. 'hello@your-domain.lv'.
   * While empty, the Contact section shows "contact details will be published here".
   */
  contactEmail: '',

  /**
   * Public URL of the working Agrilens prototype (the app, not this website).
   * TODO(Marc): add it once the app is deployed. While empty, no link is shown.
   */
  appUrl: '',

  /** Real social accounts only. Leave the list empty if there are none. */
  socials: [] as SocialLink[],

  /** Team profiles. Leave empty until real names and roles are agreed. */
  team: [] as TeamMember[],
} as const;

export const nav = [
  { href: '#product', label: 'Product' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#focus', label: 'Our focus' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const;
