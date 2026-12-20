// AVN Interiors portfolio. Facts (name, location, area, year) from avninteriors.com project pages,
// retrieved 2026-12-20. Images are AVN Interiors' own published photographs, optimised into /public/images.

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  category: 'residential' | 'workplace';
  categoryLabel: string;
  location: string;
  city: string;
  area: string;
  year: string;
  cover: string;
  hero: string;
  images: string[];
  description: string;
  featured?: boolean;
};

const gallery = (slug: string, count: number, skip: number[] = []) =>
  Array.from({ length: count }, (_, i) => i + 1)
    .filter((n) => !skip.includes(n))
    .map((n) => `/images/projects/${slug}/${String(n).padStart(2, '0')}.jpg`);

export const projects: Project[] = [
  {
    slug: 'tranquility',
    name: 'Tranquility',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Juhu, Mumbai',
    city: 'Mumbai',
    area: '4000 sqft',
    year: '2023',
    cover: '/images/site/portfolio/01.jpg',
    hero: '/images/projects/tranquility/01.jpg',
    images: gallery('tranquility', 18),
    description:
      'A 4,000 sq ft residence in Juhu, Mumbai, completed in 2023. AVN Interiors designed the home as a calm, contemporary space — a quiet retreat in the middle of the city, shaped around the people who live in it.',
    featured: true,
  },
  {
    slug: 'h-house',
    name: 'H House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Malabar Hill, Mumbai',
    city: 'Mumbai',
    area: '6000 sqft',
    year: '2020',
    cover: '/images/site/portfolio/02.jpg',
    hero: '/images/projects/h-house/02.jpg',
    images: gallery('h-house', 12),
    description:
      'With a fusion of modern details and traditional motifs, H House is a 6,000 sq ft home in Malabar Hill, Mumbai, completed in 2020. The collection of details helps create a space that is both uniquely yours and made to be treasured.',
    featured: true,
  },
  {
    slug: 'v-house',
    name: 'V House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Baner, Pune',
    city: 'Pune',
    area: '2400 sqft',
    year: '2019',
    cover: '/images/site/portfolio/03.jpg',
    hero: '/images/projects/v-house/01.jpg',
    images: gallery('v-house', 9),
    description:
      'A 2,400 sq ft home in Baner, Pune, completed in 2019. V House carries the studio’s contemporary, story-led approach beyond Mumbai, with clean lines and considered detail throughout.',
  },
  {
    slug: 'a-house',
    name: 'A House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Kandla, Kutch',
    city: 'Kutch',
    area: '3600 sqft',
    year: '2020',
    cover: '/images/site/portfolio/04.jpg',
    hero: '/images/projects/a-house/05.jpg',
    images: gallery('a-house', 16),
    description:
      'A 3,600 sq ft family home in Kandla, Kutch, completed in 2020. A House has both formal and informal living spaces that work for private family moments and for social gatherings, with bright, airy rooms and a distinct character in every space.',
  },
  {
    slug: 'ls-office',
    name: 'L S Office',
    eyebrow: 'Workplace',
    category: 'workplace',
    categoryLabel: 'Workplace',
    location: 'Mumbai',
    city: 'Mumbai',
    area: '1005 sqft',
    year: '2018',
    cover: '/images/site/portfolio/05.jpg',
    hero: '/images/projects/ls-office/06.jpg',
    images: gallery('ls-office', 8),
    description:
      'A 1,005 sq ft workplace in Mumbai, completed in 2018. L S Office brings the studio’s interior approach to the office — a reception, cabins, meeting rooms and staff areas designed to work together as one space.',
    featured: true,
  },
  {
    slug: 'k-house',
    name: 'K House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Santacruz, Mumbai',
    city: 'Mumbai',
    area: '2800 sqft',
    year: '2015',
    cover: '/images/site/portfolio/06.jpg',
    hero: '/images/projects/k-house/03.jpg',
    images: gallery('k-house', 14),
    description:
      'A 2,800 sq ft residence in Santacruz, Mumbai, completed in 2015. K House is part of the studio’s long portfolio of Mumbai homes, designed with the studio’s modern, timeless sensibility.',
  },
  {
    slug: 'm-house',
    name: 'M House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Thane',
    city: 'Thane',
    area: '3600 sqft',
    year: '2018',
    cover: '/images/site/portfolio/07.jpg',
    hero: '/images/projects/m-house/01.jpg',
    images: gallery('m-house', 12),
    description:
      'A 3,600 sq ft home in Thane, completed in 2018. M House is a spacious family residence planned room by room, with the studio’s eye for detail carried through every space.',
  },
  {
    slug: 'l-house',
    name: 'L House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Bandra, Mumbai',
    city: 'Mumbai',
    area: '1800 sqft',
    year: '2021',
    cover: '/images/site/portfolio/08.jpg',
    hero: '/images/projects/l-house/02.jpg',
    images: gallery('l-house', 13),
    description:
      'An 1,800 sq ft apartment in Bandra, Mumbai, completed in 2021. Featured in Architectural Digest, this fluid home overlooks the sea and is resplendent in blacks, whites, greys and hints of gold — designed so every space highlights the view.',
    featured: true,
  },
  {
    slug: 'avn-house',
    name: 'AVN House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Juhu, Mumbai',
    city: 'Mumbai',
    area: '1400 sqft',
    year: '2018',
    cover: '/images/site/portfolio/09.jpg',
    hero: '/images/projects/avn-house/01.jpg',
    images: gallery('avn-house', 11),
    description:
      'A 1,400 sq ft residence in Juhu, Mumbai, completed in 2018. AVN House is a compact home where every detail is made to count — contemporary, functional and full of character.',
  },
  {
    slug: 'level-the-residences',
    name: 'Level – The Residences',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Andheri, Mumbai',
    city: 'Mumbai',
    area: '944 sqft',
    year: '2021',
    cover: '/images/site/portfolio/10.jpg',
    hero: '/images/projects/level-the-residences/03.jpg',
    images: gallery('level-the-residences', 4),
    description:
      'A 944 sq ft residence in Andheri, Mumbai, completed in 2021. Level – The Residences shows how a compact city apartment can feel generous with well-planned spaces and considered finishes.',
  },
  {
    slug: 'aikyam',
    name: 'Aikyam',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Khar, Mumbai',
    city: 'Mumbai',
    area: '3500 sqft',
    year: '2023',
    cover: '/images/site/portfolio/11.jpg',
    hero: '/images/projects/aikyam/01.jpg',
    images: gallery('aikyam', 16),
    description:
      'A 3,500 sq ft home in Khar, Mumbai, completed in 2023. Aikyam is a modern family residence designed by AVN Interiors, with warm materials and a sense of harmony through every room.',
    featured: true,
  },
  {
    slug: 'lwc',
    name: 'LWC · Lodha World Crest',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Lower Parel, Mumbai',
    city: 'Mumbai',
    area: '2150 sqft',
    year: '2019',
    cover: '/images/site/portfolio/12.jpg',
    hero: '/images/projects/lwc/04.jpg',
    images: gallery('lwc', 10, [8]),
    description:
      'A 2,150 sq ft luxury apartment at Lodha World Crest, Lower Parel, Mumbai, completed in 2019. The design reflects the studio’s contemporary approach to high-rise city living.',
  },
  {
    slug: 'tt-house',
    name: 'T T House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Andheri, Mumbai',
    city: 'Mumbai',
    area: '1350 sqft',
    year: '2021',
    cover: '/images/site/portfolio/13.jpg',
    hero: '/images/projects/tt-house/01.jpg',
    images: gallery('tt-house', 10),
    description:
      'A 1,350 sq ft home in Andheri, Mumbai, completed in 2021. T T House is a contemporary residence shaped around the studio’s timeless principles of design.',
  },
  {
    slug: 'indiabulls-blu',
    name: 'Indiabulls Blu',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Worli, Mumbai',
    city: 'Mumbai',
    area: '1000 sqft',
    year: '2021',
    cover: '/images/site/portfolio/14.jpg',
    hero: '/images/projects/indiabulls-blu/04.jpg',
    images: gallery('indiabulls-blu', 11),
    description:
      'A 1,000 sq ft residence at Indiabulls Blu, Worli, Mumbai, completed in 2021. A city home with a refined, contemporary finish in the heart of Worli.',
  },
  {
    slug: 'n-house',
    name: 'N House',
    eyebrow: 'Private Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Juhu, Mumbai',
    city: 'Juhu',
    area: '1300 sqft',
    year: '2019',
    cover: '/images/site/portfolio/15.jpg',
    hero: '/images/projects/n-house/01.jpg',
    images: gallery('n-house', 10),
    description:
      'A 1,300 sq ft home in Juhu, Mumbai, completed in 2019. N House is a modern Mumbai residence with the studio’s signature blend of function and beauty.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const featuredProjects = projects.filter((p) => p.featured);
