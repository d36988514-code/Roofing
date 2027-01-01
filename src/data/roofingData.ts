export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  iconKey: 'storm' | 'repair' | 'replace' | 'commercial';
  details: {
    overview: string;
    deliverables: string[];
    timeline: string;
    warranty: string;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  featured?: boolean;
  paragraphs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_roofers_sky_1798799692719.jpg',
  about: '/src/assets/images/about_architectural_roof_1798799694302.jpg',
  storm: '/src/assets/images/service_storm_damage_1798799695225.jpg',
  repair: '/src/assets/images/service_roof_repair_1798799696208.jpg',
  replacement: '/src/assets/images/service_roof_replacement_1798799695924.jpg',
  commercial: '/src/assets/images/service_commercial_flat_1798799695940.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'storm-damage',
    title: 'Storm Damage & Insurance',
    category: 'storm damage',
    description:
      'Rapid emergency tarping, photo-documented hail and wind assessments, and direct adjuster coordination so legitimate claims move smoothly.',
    image: IMAGES.storm,
    imageAlt: 'Roofing inspector checking hail and rain wear on charcoal shingles',
    iconKey: 'storm',
    details: {
      overview:
        'When severe wind or hail hits, documentation and speed determine whether secondary interior damage happens. Our field inspectors deliver forensic photo reports within 24 hours and meet adjusters on-site.',
      deliverables: [
        'Emergency weatherproof tarping and active leak containment',
        'Detailed slope-by-slope hail bruise and crease photo ledger',
        'Line-item scope comparison prepared for insurance review',
        'Full code-upgrade installation after claim authorization',
      ],
      timeline: 'Inspection within 24 hours; full restoration in 1–3 days once approved.',
      warranty: '10-year workmanship warranty plus manufacturer wind rating coverage.',
    },
  },
  {
    id: 'roof-repair',
    title: 'Roof Repair',
    category: 'residential',
    description:
      'Targeted leak detection, flashing rebuilds, valley resealing, and shingle matching to extend the structural service life of your existing roof.',
    image: IMAGES.repair,
    imageAlt: 'Skilled roofer installing dark shingles and matte black metal flashing',
    iconKey: 'repair',
    details: {
      overview:
        'Not every leak calls for a full tear-off. We trace moisture back to the actual entry point—chimney step flashing, skylight curbs, pipe boots, or lifted ridge caps—and rebuild it permanently.',
      deliverables: [
        'Thermal and physical attic moisture trace',
        'Custom-bent aluminum or steel chimney and wall flashing',
        'Matched architectural shingle or slate tile replacement',
        'Ridge vent and intake airflow balance check',
      ],
      timeline: 'Most residential repairs are completed in a single day.',
      warranty: '5-year leak-free guarantee on all repaired zones.',
    },
  },
  {
    id: 'roof-replacement',
    title: 'Roof Replacement',
    category: 'residential',
    description:
      'Complete tear-off to bare decking, ice-and-water membrane shielding, synthetic underlayment, and architectural shingle or standing-seam metal installs.',
    image: IMAGES.replacement,
    imageAlt: 'Contemporary suburban home with newly installed dark charcoal shingle and metal roof',
    iconKey: 'replace',
    details: {
      overview:
        'We replace aging roofs as complete engineered assemblies—never laying new shingles over compromised decking. Every valley, eave, and penetration is sealed to modern building code.',
      deliverables: [
        'Full tear-off with landscape tarping and magnetic nail sweep',
        'Rotted OSB or plywood sheathing replacement prior to dry-in',
        'Ice and water shield across all eaves, valleys, and skylights',
        'Class 4 impact-resistant shingle or standing-seam steel options',
      ],
      timeline: '1–2 days for standard residential footprints; 3–4 days for complex metal systems.',
      warranty: '10-year Crestline workmanship warranty and up to 50-year material coverage.',
    },
  },
  {
    id: 'flat-commercial',
    title: 'Flat & Commercial Roofing',
    category: 'commercial',
    description:
      'Low-slope TPO, EPDM, and modified bitumen systems engineered for warehouses, retail plazas, and multi-family buildings with minimal operational downtime.',
    image: IMAGES.commercial,
    imageAlt: 'Aerial view of a newly installed white TPO flat commercial warehouse roof',
    iconKey: 'commercial',
    details: {
      overview:
        'Commercial envelopes demand heat-welded seams, positive tapered drainage, and clean curb detailing around rooftop HVAC units. We stage materials cleanly so tenants stay operational.',
      deliverables: [
        'Core-cut moisture surveys and thermal deck mapping',
        'Tapered polyiso insulation design to eliminate ponding water',
        'Heat-welded 60-mil or 80-mil TPO and EPDM membrane installs',
        'Scheduled bi-annual preventative maintenance logs',
      ],
      timeline: 'Phased scheduling tailored to loading docks and business hours.',
      warranty: '20-year NDL (No Dollar Limit) manufacturer system warranty eligible.',
    },
  },
];

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: 't1',
    name: 'David Morales',
    initials: 'DM',
    avatarBg: '#115532',
    role: 'Homeowner',
    location: 'Northgate',
    rating: 5,
    quote:
      'After a spring hailstorm cracked half our west slope, Crestline walked the adjuster through every photo report. Full tear-off and new charcoal shingles finished cleanly in two days.',
  },
  {
    id: 't2',
    name: 'Hannah Lindqvist',
    initials: 'HL',
    avatarBg: '#262626',
    role: 'Property Manager',
    location: 'Westpark Commons',
    rating: 5,
    quote:
      'We manage four retail buildings and Crestline is the only roofing crew that hits scheduled dates without disrupting tenants. Their TPO flashing work stopped leaks two others missed.',
  },
  {
    id: 't3',
    name: 'Trevor Callahan',
    initials: 'TC',
    avatarBg: '#1C3B2A',
    role: 'Homeowner',
    location: 'Oakridge',
    rating: 5,
    quote:
      'Every crew member knew their exact task from staging to cleanup. They replaced three sheets of soft decking, documented each step with pictures, and left zero stray nails in the drive.',
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: 't4',
    name: 'Priya Subramanian',
    initials: 'PS',
    avatarBg: '#262626',
    role: 'Facilities Director',
    location: 'Millbrook Industrial',
    rating: 5,
    quote:
      'They re-roofed our 38,000 sq ft distribution warehouse ahead of autumn rains while keeping every dock open. Drainage improved immediately after adding tapered insulation.',
  },
  {
    id: 't5',
    name: 'Grant Kowalski',
    initials: 'GK',
    avatarBg: '#115532',
    role: 'Homeowner',
    location: 'Cedar Hills',
    rating: 5,
    quote:
      'Straightforward pricing with no upsell pressure. We had a persistent leak around our skylight curb and they rebuilt the flashing instead of pushing a whole roof replacement.',
  },
  {
    id: 't6',
    name: 'Miriam Okafor',
    initials: 'MO',
    avatarBg: '#1C3B2A',
    role: 'HOA Board Chair',
    location: 'Riverbend Townhomes',
    rating: 5,
    quote:
      'Replacing roofs across twelve attached townhomes takes real coordination. Weekly schedules went out on time, dumpsters cleared daily, and every homeowner signed off happy.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Standing-Seam Metal vs. Architectural Shingles: Real 20-Year Cost Breakdown',
    date: '04 Mar 2026',
    readTime: '6 min read',
    category: 'Materials',
    excerpt:
      'Comparing upfront installation pricing, wind uplift resilience, insurance discounts, and lifecycle maintenance across modern residential rooflines.',
    image: IMAGES.replacement,
    imageAlt: 'Modern home featuring both dark charcoal architectural shingles and standing-seam metal roof accents',
    objectPosition: 'object-center',
    featured: true,
    paragraphs: [
      'Homeowners planning a full replacement frequently weigh architectural asphalt shingles against standing-seam steel. While shingles typically cost 45% to 55% less on day one, total ownership cost depends heavily on how long you plan to stay in the home and how exposed your lot is to hail and high winds.',
      'Class 4 impact-resistant architectural shingles have closed much of the durability gap over the past decade. Installed over synthetic underlayment with proper ridge ventilation, they deliver 25 to 30 years of dependable weatherproofing and are straightforward to repair after localized tree limb strikes.',
      'Standing-seam metal shines on clean gable planes and coastal or snow-heavy corridors. Concealed fasteners eliminate exposed neoprene washers, the baked Kynar 500 finish resists UV chalking, and reflective pigments trim peak summer attic heat gain by up to 20 percent. Many homeowners opt for a hybrid roofline—architectural shingles on primary slopes paired with matte black standing-seam metal over porches and dormers.',
    ],
  },
  {
    id: 'post-2',
    title: 'What Adjusters Actually Look for After a Hail or Wind Event',
    date: '18 Feb 2026',
    readTime: '4 min read',
    category: 'Storm Guide',
    excerpt:
      'How to tell harmless granule wash from functional shingle bruising, and which ground-level photos protect your claim timeline.',
    image: IMAGES.storm,
    imageAlt: 'Inspector documenting shingle wear after a rainstorm',
    objectPosition: 'object-top',
    paragraphs: [
      'Not every thunderstorm warrants a claim, and filing prematurely with insufficient evidence can leave a zero-dollar record on your policy history. Start safely from the ground by inspecting soft metals: aluminum downspouts, box vents, and mailbox lids tell the true story of hailstone diameter.',
      'On the roof surface itself, insurance adjusters measure functional damage inside standardized 10-by-10-foot test squares—typically looking for 8 to 10 clear impact bruises that fracture the fiberglass mat beneath the granules. Loose flashing, creased tabs flipped backward by wind gusts, and torn ridge caps are documented separately.',
      'Having an independent, time-stamped photo report ready before the adjuster arrives keeps the walkthrough factual and prevents missed soft-metal accessories, drip edge upgrades, or code-required ice and water barrier.',
    ],
  },
  {
    id: 'post-3',
    title: 'Five Flashing Failures Behind Most "Mystery" Ceiling Leaks',
    date: '29 Jan 2026',
    readTime: '5 min read',
    category: 'Maintenance',
    excerpt:
      'Why nearly 80% of residential leaks originate at chimneys, skylights, and plumbing boots rather than the open field of shingles.',
    image: IMAGES.repair,
    imageAlt: 'Roofer rebuilding metal ridge flashing with precision tools',
    objectPosition: 'object-center',
    paragraphs: [
      'When water stains appear on a ceiling drywall seam, most homeowners assume a shingle blew off directly above it. In practice, water travels horizontally down rafters before dripping, and the actual entry point is almost always where the roof plane meets a vertical penetration.',
      'Neoprene rubber pipe boots dry out and split after 10 to 12 summers of UV exposure. Chimney counter-flashing caulked directly against brick mortar joints pulls away with freeze-thaw cycles instead of being reglet-cut into the masonry. Skylights installed without factory step-flashing kits trap debris and back up during heavy downpours.',
      'Replacing failed flashing during a routine annual check costs a fraction of interior drywall remediation and prevents silent decking rot along attic eaves.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do you really provide free roof inspections with no obligation?',
    answer:
      'Yes. A licensed Crestline inspector will walk your roof planes, check attic ventilation and flashing seals, and send over a full photo-documented condition report with clear repair vs. replacement options—completely free and without pushy sales tactics.',
  },
  {
    id: 'faq-2',
    question: 'How long does a standard residential roof replacement take?',
    answer:
      'Most single-family homes under 3,500 square feet are stripped, re-decked where needed, dried in, installed, and magnet-swept within 1 to 2 working days. Larger multi-plane homes or custom standing-seam metal assemblies typically take 3 to 4 days.',
  },
  {
    id: 'faq-3',
    question: 'Will you work directly with my insurance adjuster on storm claims?',
    answer:
      'Absolutely. We document every slope with date-stamped photos, prepare a transparent line-item scope matching local building codes, and meet your adjuster on-site when requested so nothing critical—like drip edge, flashing, or decking—gets overlooked.',
  },
  {
    id: 'faq-4',
    question: 'What warranties back your workmanship and materials?',
    answer:
      'Every full replacement is backed by our transferable 10-year Crestline workmanship warranty covering installation defects and leak-free performance, paired with manufacturer material warranties ranging from 30 to 50 years (or 20-year NDL warranties on commercial TPO systems).',
  },
];

export const CLIENT_LOGOS = [
  'NORTHGATE HOMES',
  'MILLBROOK LOGISTICS',
  'OAKRIDGE ESTATES',
  'HARBORVIEW PROPERTIES',
  'CEDARSTONE BUILDERS',
  'WESTPARK RETAIL',
  'IRONWOOD ARCH',
  'RIVERBEND HOA',
];
