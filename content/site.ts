// Verified business content for AVN Interiors.
// Sources: https://www.avninteriors.com/ (home, about, contact, portfolio, project pages,
// digital-features, magzine-features), retrieved 2026-12-20. See .website-factory/ for the brief.

export const site = {
  name: "AVN Interiors",
  shortName: "AVN",
  founded: 2011,
  tagline: "Creating joy with design.",
  phoneDisplay: "+91 98196 90329",
  phoneHref: "tel:+919819690329",
  whatsapp: "919819690329",
  email: "info@avninteriors.com",
  founderEmail: "aditivoranair@avninteriors.com",
  addressLines: ["Soni House, 4th N.S Road", "JVPD Scheme, Vile Parle West", "Mumbai 400056, Maharashtra, India"],
  addressFull: "Soni House, 4th N.S Road, JVPD Scheme, Vile Parle West, Mumbai 400056, Maharashtra, India",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Soni+House+4th+N.S+Road+JVPD+Scheme+Vile+Parle+West+Mumbai+400056",
  instagram: "https://www.instagram.com/avninteriors/",
  pinterest: "https://in.pinterest.com/avninteririors/interior-designer-in-mumbai-avninteriorscom/",
  siteUrl: "https://www.avninteriors.com",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Our Studio", href: "/studio" },
  { label: "Our Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const tickerItems = [
  "AVN Interiors",
  "Best of Houzz 2019",
  "Leading Interior Design Firm of 2019 · Maharashtra",
  "Featured in Architectural Digest",
  "Featured in India Today",
  "Featured in Good Homes",
];

export const founder = {
  name: "Aditi Vora Nair",
  role: "Founder & Principal Designer",
  bio: "Aditi Vora Nair is an interior designer with an ever-insatiable oneness for design. She is the founder and director of AVN Interiors, a studio that specialises in beautiful, bespoke spaces designed to enhance everyday living. She is a graduate of the American University of Sharjah and the Kent Institute of Art & Design (UK).",
  bio2: "Aditi has worked on both national and international scales to invent environments that are contemporary and fun. Her vision has always been to create modern interiors that rise above trend and follow timeless principles of design — as well as her aim of creating joy with her designs.",
  quote: "Every space has a story. We believe that if the space inspires you, it will inspire others. Let us bring yours to life.",
  photo: "/images/site/about/02.jpg",
};

export const team = [
  { name: "Shraddha Jain", role: "PA · Interior Designer" },
  { name: "Danish Shaikh", role: "3D Visualiser" },
  { name: "Forum Shah", role: "Interior Designer" },
  { name: "Pranali Gaikar", role: "Interior Designer" },
  { name: "Vansh Vedant", role: "3D Visualiser" },
  { name: "Poonam Pawar", role: "Interior Designer" },
  { name: "Priyanka Gohil", role: "Interior Designer" },
  { name: "Ashish Mestri", role: "3D Visualiser" },
  { name: "Shubham Rode", role: "Interior Designer" },
];

export const values = [
  {
    num: "01",
    title: "Bespoke spaces, designed around you",
    text: "Every project starts with the people who will live or work in it. Each design is made for one space and one brief — never pulled from a shelf.",
  },
  {
    num: "02",
    title: "Designed to rise above trend",
    text: "Modern interiors that follow timeless principles of design. Materials and details are chosen to look right for years, not only on handover day.",
  },
  {
    num: "03",
    title: "Story-led design",
    text: "Every space has a story. We look for the idea that makes a room feel like its owner, then build the design around it.",
  },
  {
    num: "04",
    title: "Joy in the everyday",
    text: "Creating joy with design is the studio's aim. Beauty matters most when it makes daily life feel better.",
  },
  {
    num: "05",
    title: "Contemporary and functional",
    text: "A modern approach to planning and detail, with an eye for how a space actually works for the people in it.",
  },
  {
    num: "06",
    title: "Recognised work",
    text: "Named Leading Interior Design Firm of 2019 in Maharashtra and a Best of Houzz 2019 winner, with work published in Architectural Digest, India Today and Good Homes.",
  },
];

export const services = [
  {
    num: "01",
    title: "Residential",
    text: "Homes designed for everyday living — apartments, penthouses and houses across Mumbai and beyond.",
    href: "/services/residential",
  },
  {
    num: "02",
    title: "Commercial",
    text: "Commercial spaces planned for the people who use them and the business they serve.",
    href: "/services/commercial",
  },
  {
    num: "03",
    title: "Workplace",
    text: "Offices designed to meet the pace of work and support the way your team works.",
    href: "/services/workplace",
  },
];

export type ProcessStep = {
  n: string;
  group: string;
  title: string;
  text: string;
  receive: string;
};

export const processGroups = [
  { label: "Discover", count: 3 },
  { label: "Define", count: 2 },
  { label: "Design", count: 2 },
  { label: "Build", count: 2 },
  { label: "Handover", count: 1 },
];

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    group: "Discover",
    title: "Enquiry & discovery call",
    text: "You tell us about the space and how you want to use it. We learn about the property, its layout, your timeline and the investment you have in mind.",
    receive: "A clear first read on fit, scope and next steps.",
  },
  {
    n: "02",
    group: "Discover",
    title: "Budgetary estimate & proposal",
    text: "From the layout and your requirements we prepare a budgetary estimate and a written proposal covering scope, design direction and the approach to materials.",
    receive: "A proposal you can study, share and question.",
  },
  {
    n: "03",
    group: "Discover",
    title: "Proposal meeting",
    text: "We meet you at the property, your office or our studio to walk through the proposal in person and answer every question before anything is committed.",
    receive: "Alignment on vision, scope and budget range.",
  },
  {
    n: "04",
    group: "Define",
    title: "Site visit",
    text: "Our team visits the site to measure, survey services and structure, and understand society and building constraints, so the design is drawn for what is really there.",
    receive: "Accurate measurements and a list of site constraints.",
  },
  {
    n: "05",
    group: "Define",
    title: "Confirmation & team assignment",
    text: "Once you are comfortable, the project is confirmed with an agreed scope and a design team is assigned to your home or workplace.",
    receive: "A confirmed project and a named team.",
  },
  {
    n: "06",
    group: "Design",
    title: "Design development",
    text: "We design to your specific requirements: space planning, concept, 3D visualisation, material and finish selection, joinery detailing and lighting.",
    receive: "Layouts, 3D views and material boards.",
  },
  {
    n: "07",
    group: "Design",
    title: "Design approval",
    text: "You review the designs and finishes with us, and we refine until you are fully happy. Execution begins only after you sign off on the design.",
    receive: "Signed-off designs and finish selections.",
  },
  {
    n: "08",
    group: "Build",
    title: "Execution plan",
    text: "Approved designs become working drawings, an itemised scope with rates, a dated schedule and a procurement plan, with payment tied to clear milestones.",
    receive: "Drawings, itemised scope and a dated schedule.",
  },
  {
    n: "09",
    group: "Build",
    title: "Execution on site",
    text: "Our team and trusted contractors carry the work on site, with the design team checking quality and keeping you updated as the space takes shape.",
    receive: "Regular progress updates and quality checks.",
  },
  {
    n: "10",
    group: "Handover",
    title: "Styling & handover",
    text: "Final finishing, cleaning and styling. We close the snag list together and hand over a space that is ready to live in or move into on day one.",
    receive: "Your keys, and support after handover.",
  },
];

export const faqs = [
  {
    q: "Where is AVN Interiors based?",
    a: "Our studio is at Soni House, 4th N.S Road, JVPD Scheme, Vile Parle West, Mumbai 400056. We work with clients across Mumbai and have completed projects in Pune and Kutch as well.",
  },
  {
    q: "Which areas of Mumbai do you design in?",
    a: "Our project portfolio includes homes and offices in Juhu, Khar, Bandra, Santacruz, Andheri, Malabar Hill, Worli, Lower Parel and Thane. Our own projects have also taken us to Baner in Pune and Kandla in Kutch.",
  },
  {
    q: "What services does the studio offer?",
    a: "AVN Interiors works across residential, commercial and workplace interiors — from private homes and penthouses to offices and commercial spaces.",
  },
  {
    q: "Who leads the design work?",
    a: "The studio was founded in 2011 by Aditi Vora Nair, a graduate of the American University of Sharjah and the Kent Institute of Art & Design (UK). Aditi leads the design work with the studio's team of interior designers and 3D visualisers.",
  },
  {
    q: "What recognition has the studio received?",
    a: "AVN Interiors was named the Leading Interior Design Firm of 2019 in Maharashtra and was a Best of Houzz 2019 winner. The studio's work has been featured in Architectural Digest, India Today and Good Homes, among others.",
  },
  {
    q: "How do I start a project?",
    a: "Call us on +91 98196 90329, message us on WhatsApp or send the enquiry form on the contact page. Share a few details about your space and our team will take it from there.",
  },
];

export const stats = [
  { value: 15, suffix: "", label: "Years of practice" },
  { value: 15, suffix: "", label: "Projects in the portfolio" },
  { value: 9, suffix: "", label: "Designers & visualisers" },
  { value: 6, suffix: "", label: "Published features" },
];

export const features = [
  {
    pub: "Architectural Digest",
    title: "A Mumbai apartment that comes alive with the changing hues of the sky and sea",
    text: "When Aditi Vora Nair of AVN Interiors was entrusted with redesigning a 1,800-square-foot Bandra apartment that overlooked the sea, she knew every space had to be designed to highlight the beautiful view. The result is a fluid space, resplendent in blacks, whites, greys and hints of gold.",
    href: "https://www.architecturaldigest.in/story/avn-interiors-mumbai-apartment-with-beautiful-sea-views/",
  },
  {
    pub: "India Today",
    title: "Using a unique approach",
    text: "Bringing the outside in might be trending right now, but getting the ratio right can be tricky. Take a tip or two from Aditi Vora Nair, who has designed this Mumbai penthouse with a very strong relationship between the interiors and nature outside — at the entrance, a glazed courtyard open to the sky with a single tree at its centre.",
    href: "https://www.indiatoday.in/magazine/supplement/story/20190128-live-large-1433845-2019-01-18",
  },
  {
    pub: "Architectural Digest",
    title: "This family home in Gandhidham flaunts contemporary opulence",
    text: "This home has both formal and informal living spaces that work perfectly for private family moments and social gatherings. The bright and airy appeal is enhanced by the light beige walls and neutral-toned flooring. Decor elements and furniture arrangements infuse a distinct character into the spaces.",
    href: "https://www.architecturaldigest.in/story/this-family-home-in-gandhidham-flaunts-contemporary-opulence/",
  },
  {
    pub: "Delightfull",
    title: "Best interior designers in Mumbai",
    text: "A leading interior design studio that is unifying architecture and interiors to give a new definition and inspiration to design. Aditi Vora Nair at AVN Interiors promises to fulfil the growing appetite for design by approaching each project in an unbiased way.",
    href: "https://delightfull.eu/inspirations/2021/01/06/top-20-best-interior-designers-in-mumbai/",
  },
  {
    pub: "Archisense",
    title: "Penthouse 2 by AVN Interior Architects",
    text: "Aditi Vora Nair of AVN Interior Architects designed this stunning contemporary penthouse project. The penthouse embodies the best aspects of modern living while rounding up a cosy home.",
    href: "https://www.indiatoday.in/magazine/supplement/story/20190128-live-large-1433845-2019-01-18",
  },
  {
    pub: "Good Homes",
    title: "Name to know: Aditi Vora Nair",
    text: "Good Homes features Aditi Vora Nair among the names to know in Indian design.",
    href: "https://www.goodhomes.co.in/design-and-style/style-makers/name-to-know-aditi-vora-nair-6283-1.html",
  },
];

export const magazineFeatures = [
  { name: "Architectural Digest", href: "https://www.architecturaldigest.in/story/avn-interiors-mumbai-apartment-with-beautiful-sea-views/" },
  { name: "Good Homes — An interconnection of volumes and colours", href: "https://www.goodhomes.co.in/home-and-design-trends/an-interconnection-of-volumes-and-colours-emanates-from-this-mumbai-flat-8406.html" },
  { name: "Good Homes — Name to know: Aditi Vora Nair", href: "https://www.goodhomes.co.in/design-and-style/style-makers/name-to-know-aditi-vora-nair-6283-1.html" },
];
