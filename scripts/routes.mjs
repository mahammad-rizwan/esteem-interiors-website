// SEO for every route: title + meta description. Used by the app (document.title on navigation)
// and by scripts/deploy.mjs (each route gets its own static index.html, plus sitemap.xml).
// Project ids are kept in sync with PROJECT_META ids in src/data/site.js.
export const SITE_URL = 'https://esteeminteriorsconsultants.com';
const BRAND = 'Esteem Interiors & Consultants';

const PROJECTS = [
  { id: 'pizza-bakery-hsr', name: 'The Pizza Bakery, HSR Layout', kind: 'restaurant interiors' },
  { id: 'pizza-bakery-koramangala', name: 'The Pizza Bakery, Koramangala', kind: 'restaurant interiors' },
  { id: 'blue-hyundai-rajajinagar', name: 'Blue Hyundai Showroom, Rajajinagar', kind: 'car showroom interiors' },
  { id: 'blue-hyundai-service', name: 'Blue Hyundai Service Centre, Rajajinagar', kind: 'service centre interiors' },
  { id: 'blue-hyundai-hesarghatta', name: 'Blue Hyundai Showroom, Hesarghatta', kind: 'car showroom interiors' },
];
export const PROJECT_IDS = PROJECTS.map((p) => p.id);

export const PAGES = {
  '/': {
    title: `${BRAND} | Interior Designers & Contractors in Bangalore`,
    description: 'Esteem Interiors & Consultants: interior designers, interior contractors and turnkey consultants in Bangalore (Bengaluru) since 1996. 350+ homes, showrooms, restaurants and offices delivered.',
  },
  '/about': {
    title: `About Esteem Interiors, Bangalore | ${BRAND}`,
    description: 'Founded in Bengaluru in 1996 by Mohammed Ameenuddin, Esteem Interiors & Consultants designs and builds homes, showrooms, restaurants and offices with its own factory and in-house team.',
  },
  '/projects': {
    title: `Interior Projects in Bangalore | ${BRAND}`,
    description: 'Restaurant, showroom, office and home interiors by Esteem Interiors & Consultants across Bangalore: The Pizza Bakery, Blue Hyundai and more.',
  },
  '/services': {
    title: `Interior Design, Turnkey & Construction Services, Bangalore | ${BRAND}`,
    description: 'Residential and commercial interior design, turnkey projects, construction, renovation and consulting in Bangalore by Esteem Interiors & Consultants.',
  },
  '/contact': {
    title: `Contact Esteem Interiors, Bangalore | ${BRAND}`,
    description: 'Visit or call Esteem Interiors & Consultants at #7, Lalbagh Fort Road, Mavalli, Bengaluru 560004. Phone +91 93418 18210, WhatsApp +91 81473 67609. Free consultation.',
  },
  ...Object.fromEntries(PROJECTS.map((p) => ['/projects/' + p.id, {
    title: `${p.name} | ${BRAND}`,
    description: `${p.name}: ${p.kind} designed and built by Esteem Interiors & Consultants, Bangalore.`,
  }])),
};
