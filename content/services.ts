export type ServicePage = {
  slug: string;
  label: string;
  heroTitle: string;
  heroKicker: string;
  heroImageKey: string;
  introTitle: string;
  intro: string;
  approachTitle: string;
  approach: string[];
  listTitle: string;
  list: { title: string; text: string }[];
  whyTitle: string;
  why: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'residential',
    label: 'Residential interiors',
    heroKicker: 'Residential · Mumbai',
    heroTitle: 'Interior design for homes in Mumbai',
    heroImageKey: 'residential',
    introTitle: 'Homes designed for everyday living.',
    intro:
      'AVN Interiors designs residences across Mumbai — apartments, penthouses and family houses in Juhu, Khar, Bandra, Santacruz, Andheri, Malabar Hill, Worli, Lower Parel and Thane, and as far as Pune and Kutch. Each home is designed around the people who live in it.',
    approachTitle: 'Designed around your story.',
    approach: [
      'Every space has a story. We look for the idea that makes a room feel like its owner, then build the design around it.',
      'Modern interiors that rise above trend and follow timeless principles of design — finished with care and made for daily life.',
      'A studio team of interior designers and 3D visualisers that helps you see the space before the work begins.',
      'Creating joy with design is the studio’s aim, and it shows in the details that make a home feel like yours.',
    ],
    listTitle: 'What we design for homes.',
    list: [
      { title: 'Apartments & penthouses', text: 'Full-home interiors for new and existing apartments.' },
      { title: 'Family houses', text: 'Larger homes planned room by room around family life.' },
      { title: 'Living & dining', text: 'Spaces made for everyday moments and for hosting.' },
      { title: 'Bedrooms & baths', text: 'Calm private spaces finished to the same standard as the rest of the home.' },
    ],
    whyTitle: 'Why homeowners choose AVN Interiors',
    why:
      'Founded in 2011 by Aditi Vora Nair, AVN Interiors was named the Leading Interior Design Firm of 2019 in Maharashtra and is a Best of Houzz 2019 winner. The studio’s homes have been featured in Architectural Digest, India Today, Good Homes and Delightfull. Every space has a story — and we believe that if the space inspires you, it will inspire others.',
    faqTitle: 'Questions about home projects.',
    faq: [
      {
        q: 'Which areas of Mumbai do you design homes in?',
        a: 'Our residential portfolio includes homes in Juhu, Khar, Bandra, Santacruz, Andheri, Malabar Hill, Worli, Lower Parel and Thane, plus projects in Pune and Kutch.',
      },
      {
        q: 'Who will design my home?',
        a: 'Aditi Vora Nair leads the design work with the studio’s team of interior designers and 3D visualisers.',
      },
      {
        q: 'How do I start a home project?',
        a: 'Call +91 98196 90329, message us on WhatsApp or use the enquiry form on the contact page. Share a few details about your home and our team will take it from there.',
      },
    ],
  },
  {
    slug: 'commercial',
    label: 'Commercial interiors',
    heroKicker: 'Commercial · Mumbai',
    heroTitle: 'Interior design for commercial spaces',
    heroImageKey: 'commercial',
    introTitle: 'Commercial spaces that work for your business.',
    intro:
      'AVN Interiors works across commercial interiors — spaces planned for the people who use them and the business they serve. The studio brings the same considered approach to commercial projects that it brings to its homes.',
    approachTitle: 'Designed for the business behind it.',
    approach: [
      'The design starts with your business — how the space is used, who comes through it and what it needs to say.',
      'A modern, functional approach with an eye for detail that holds up to daily use.',
      'A studio team of interior designers and 3D visualisers helps you see the space before the work begins.',
      'The studio’s recognition includes Leading Interior Design Firm of 2019 in Maharashtra and Best of Houzz 2019.',
    ],
    listTitle: 'What we design for commercial spaces.',
    list: [
      { title: 'Retail & showrooms', text: 'Spaces that present what you sell clearly and well.' },
      { title: 'Hospitality', text: 'Interiors made for guests, from first impression to last detail.' },
      { title: 'Offices & studios', text: 'Workplaces planned around how your team works.' },
      { title: 'Mixed-use spaces', text: 'Commercial environments with more than one purpose.' },
    ],
    whyTitle: 'Why businesses choose AVN Interiors',
    why:
      'Founded in 2011 by Aditi Vora Nair, AVN Interiors works at both national and international scale to invent environments that are contemporary and fun. The studio was named Leading Interior Design Firm of 2019 in Maharashtra and is a Best of Houzz 2019 winner.',
    faqTitle: 'Questions about commercial projects.',
    faq: [
      {
        q: 'Do you work on commercial interiors as well as homes?',
        a: 'Yes. AVN Interiors works across residential, commercial and workplace interiors.',
      },
      {
        q: 'Who leads the design?',
        a: 'Aditi Vora Nair, founder and principal designer, leads the studio’s design work.',
      },
      {
        q: 'How do I start a commercial project?',
        a: 'Call +91 98196 90329, message us on WhatsApp or use the enquiry form on the contact page.',
      },
    ],
  },
  {
    slug: 'workplace',
    label: 'Workplace interiors',
    heroKicker: 'Workplace · Mumbai',
    heroTitle: 'Interior design for workplaces',
    heroImageKey: 'workplace',
    introTitle: 'Workplaces designed for the pace of work.',
    intro:
      'Work in a professional space is about keeping up with the pace and producing impressive results. AVN Interiors designs offices and workplaces that resonate with corporate culture and support the people who work there.',
    approachTitle: 'Designed around how your team works.',
    approach: [
      'Workplaces planned around the way your team works, meets and receives visitors.',
      'Designs that carry your culture into the space and promote productivity among your workforce.',
      'A studio team of interior designers and 3D visualisers helps you see the workplace before the work begins.',
      'The studio’s own LS Office in Mumbai is part of its workplace portfolio.',
    ],
    listTitle: 'What we design for workplaces.',
    list: [
      { title: 'Offices', text: 'Workplaces planned for focus, collaboration and client meetings.' },
      { title: 'Reception & meeting spaces', text: 'The first impression and the rooms where decisions are made.' },
      { title: 'Cabins & work areas', text: 'Private and shared spaces finished to one standard.' },
      { title: 'Workplace fit-outs', text: 'Complete interiors for offices from planning through to handover.' },
    ],
    whyTitle: 'Why workplaces choose AVN Interiors',
    why:
      'Founded in 2011 by Aditi Vora Nair, AVN Interiors designs workplaces that resonate with corporate culture. The studio was named Leading Interior Design Firm of 2019 in Maharashtra and is a Best of Houzz 2019 winner.',
    faqTitle: 'Questions about workplace projects.',
    faq: [
      {
        q: 'Do you design offices?',
        a: 'Yes. Workplace interiors are one of the studio’s three service areas, alongside residential and commercial interiors. See the LS Office project in the portfolio.',
      },
      {
        q: 'Can you work around our office hours?',
        a: 'Share your building rules, working hours and constraints when you enquire, and the team will plan the project around them.',
      },
      {
        q: 'How do I start a workplace project?',
        a: 'Call +91 98196 90329, message us on WhatsApp or use the enquiry form on the contact page.',
      },
    ],
  },
];
