// Single source of truth for company details shown on the public site.
//
// Rule: never put placeholder or invented values here. Anything that is `null`
// (or an empty list) is simply not rendered, so the site stays honest until the
// real details are filled in.

export interface TeamMember {
  name: string;
  role: string;
  /** Path under /public, e.g. '/images/team/firstname.jpg' */
  photo?: string;
}

export const site = {
  name: 'Scandic Digital',

  // Production origin without trailing slash: NEXT_PUBLIC_SITE_URL=https://scandicdigital.fi
  // (must be set in the server env before `npm run build`).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? null,

  // TODO(owner): real contact email once the domain is decided.
  email: null as string | null,

  // TODO(owner): real phone number in international format, e.g. '+358 40 ...'.
  phone: null as string | null,

  // City shown as the company location.
  address: 'Helsinki',

  // TODO(owner): Y-tunnus (Finnish Business ID). Required on legal pages.
  businessId: null as string | null,

  // TODO(owner): add profile URLs to show the matching icon in the footer.
  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
  },

  // TODO(owner): real team members. The About page team section stays hidden
  // while this is empty — never add invented people.
  team: [] as TeamMember[],
};
