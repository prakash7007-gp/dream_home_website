/**
 * Central business configuration and catalog for SSG Dream Homes (Dream Home — Coimbatore).
 */
export const site = {
  name: 'Dream Home',
  brandFull: 'SSG Dream Homes',
  city: 'Coimbatore',
  logo: '/images/logo-dreamhome.jpg',
  tagline: 'Find Your Dream Home. Build Your Future.',
  instagram: 'https://www.instagram.com/ssg_dream_homes/',
  instagramHandle: '@ssg_dream_homes',

  // Sample business contact details — update with your office phone, email, and address.
  phone: '+91 80726 66612',
  email: 'prathap.c033@gmail.com',
  address: 'No. 42, Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641004',
  officeHours: 'Mon – Sat: 9:30 AM – 6:30 PM | Sun: By Appointment',
  yearsExperience: 12,
  serviceAreas: 'Coimbatore, Saravanampatti, Kalapatti, Peelamedu & Pollachi Road',
  aboutDescription:
    'SSG Dream Homes — Dream Home Coimbatore — is dedicated to helping families discover verified villas, modern apartments, and clear-title residential plots across Coimbatore. With transparent documentation, turnkey custom construction, and dedicated home loan guidance, we make buying and building simple and seamless.',

  formEndpoint: null,
}

export const instagramVideos = [
  {
    url: 'https://www.instagram.com/p/Dd88AD4pzRp/',
    title: 'Project Showcase',
    location: 'Coimbatore',
  },
  {
    url: 'https://www.instagram.com/p/DgEWjwaT5zU/',
    title: 'Villa Walkthrough',
    location: 'Coimbatore',
  },
  {
    url: 'https://www.instagram.com/p/Dg3238hx-Ru/',
    title: 'Site Progress',
    location: 'Coimbatore',
  },
  {
    url: 'https://www.instagram.com/p/DhMcrcqT4GP/',
    title: 'Dream Home Moments',
    location: 'Coimbatore',
  },
]

export const stats = [
  { value: '12+', label: 'Years Experience' },
  { value: '380+', label: 'Happy Families' },
  { value: '18', label: 'Delivered & Active Projects' },
  { value: '100%', label: 'Verified Clear Titles' },
]

export const trustStrip = [
  {
    id: 'trusted',
    title: 'Trusted Listings',
    subtitle: 'Verified Properties',
  },
  {
    id: 'expert',
    title: 'Expert Support',
    subtitle: 'Guidance at Every Step',
  },
  {
    id: 'secure',
    title: 'Secure Transactions',
    subtitle: 'Buy with Confidence',
  },
  {
    id: 'dedicated',
    title: 'Dedicated Assistance',
    subtitle: 'Always Here to Help',
  },
]

export const whyChoosePillars = [
  {
    id: 'premium',
    title: 'Premium Properties',
    subtitle: 'Across Top Locations',
  },
  {
    id: 'personalized',
    title: 'Personalized Service',
    subtitle: 'Tailored to Your Needs',
  },
  {
    id: 'transparent',
    title: 'Transparent Process',
    subtitle: 'No Hidden Charges',
  },
  {
    id: 'priority',
    title: 'Your Dream, Our Priority',
    subtitle: 'From Visit to Handover',
  },
]

export const projects = [
  {
    id: 'emerald-grove-villas',
    name: 'Luxury Villa in Green Valley',
    tagline: 'Contemporary 4 BHK duplex villa in a serene gated community',
    category: 'Villa',
    listingBadge: 'For Sale',
    status: 'ongoing',
    location: 'Saravanampatti, Coimbatore',
    beds: '4 Beds',
    baths: '4 Baths',
    sqft: '3,200 Sq Ft',
    size: '3,200 sq.ft.',
    dimensions: '40 × 55 ft plot',
    price: 18500000,
    facing: 'East & North Facing',
    possession: 'Dec 2026',
    approvals: 'DTCP & RERA Approved',
    image: '/images/project-emerald-villas.jpg',
    description:
      'A signature contemporary villa offering expansive glass balconies, warm architectural lighting, landscaped private lawns, and seamless indoor-outdoor living near Coimbatore’s IT and educational hub.',
    highlights: [
      'Vaastu-compliant East & North facing floor plans with double-height living room',
      'Earthquake-resistant RCC framed structure with premium vitrified & wooden finishes',
      'Covered two-car parking, EV charging readiness & solar water heater line',
      'Home loan pre-approved by major nationalized & private banks',
    ],
    amenities: [
      'Poolside Clubhouse',
      '24/7 CCTV & Gated Security',
      'Children’s Play Park',
      '40 ft Blacktop Roads',
      'Underground EB & Drainage',
      'Landscaped Avenue Walkways',
    ],
  },
  {
    id: 'crestview-apartments',
    name: 'Modern Apartment Living',
    tagline: 'Sunlit 3 BHK residences with panoramic balconies & clubhouse access',
    category: 'Apartment',
    listingBadge: 'For Sale',
    status: 'ongoing',
    location: 'Avinashi Road, Coimbatore',
    beds: '3 Beds',
    baths: '3 Baths',
    sqft: '1,800 Sq Ft',
    size: '1,800 sq.ft.',
    dimensions: 'UDS 640 sq.ft.',
    price: 9800000,
    facing: 'North & East Facing',
    possession: 'Oct 2026',
    approvals: 'DTCP & RERA Approved',
    image: '/images/prop-modern-apartments.jpg',
    description:
      'High-spec 3 BHK residences along the prime Avinashi Road corridor featuring wide glass-railing balconies, rooftop social decks, and effortless access to the airport, colleges, and hospitals.',
    highlights: [
      'Zero shared wall privacy design with cross-ventilation in every room',
      '100% power backup for common areas & elevators plus EV parking bays',
      '10 mins from Coimbatore International Airport & Peelamedu business hubs',
      'Transparent cost sheet with zero hidden escalation charges',
    ],
    amenities: [
      'Resort Swimming Pool',
      'Fitness & Yoga Studio',
      '24/7 Smart Surveillance',
      'Kids Play Zone',
      'Covered Stilt Parking',
      'Rainwater Harvesting',
    ],
  },
  {
    id: 'serene-family-home',
    name: 'Spacious Family Home',
    tagline: 'Ready-to-move 4 BHK independent corner residence with private garden',
    category: 'Independent Home',
    listingBadge: 'Ready to Move',
    status: 'completed',
    location: 'Kalapatti, Coimbatore',
    beds: '4 Beds',
    baths: '4 Baths',
    sqft: '2,850 Sq Ft',
    size: '2,850 sq.ft.',
    dimensions: '35 × 55 ft corner plot',
    price: 14500000,
    facing: 'North Facing Corner',
    possession: 'Ready to Move',
    approvals: 'DTCP Approved • OC Ready',
    image: '/images/project-crestview.jpg',
    description:
      'Completed luxury independent home crafted for multi-generational living, offering a serene landscaped front lawn, covered car portico, modular kitchen readiness, and an open sky terrace.',
    highlights: [
      'Immediate registration and key handover with verified parent documents',
      'Dedicated ground-floor guest suite ideal for senior family members',
      'Sweet groundwater borewell + municipal water sump included',
      'Peaceful residential neighbourhood close to leading CBSE/IB schools',
    ],
    amenities: [
      'Private Landscaped Lawn',
      '2-Car Covered Porch',
      '24/7 Perimeter Security',
      'Paved Avenue Streets',
      'Solar Ready Terrace',
      'Walkable Community Park',
    ],
  },
  {
    id: 'greenwood-avenue-plots',
    name: 'Greenwood Avenue Plots',
    tagline: 'Clear-title gated residential plots ready for immediate construction',
    category: 'Residential Plot',
    listingBadge: 'For Sale',
    status: 'ongoing',
    location: 'Karamadai Road, Coimbatore',
    beds: '1,200–2,400',
    baths: 'DTCP',
    sqft: '30×40 / 40×60',
    size: '1,200 – 2,400 sq.ft.',
    dimensions: '30 × 40 ft & 40 × 60 ft',
    price: 2650000,
    facing: 'All Facings Available',
    possession: 'Ready for Registration',
    approvals: 'DTCP & RERA Approved',
    image: '/images/project-greenwood-plots.jpg',
    description:
      'A calm, green plotted layout with wide blacktop avenues, avenue plantation, and ready infrastructure—ideal for building your bespoke villa immediately or holding as a high-growth land asset.',
    highlights: [
      'Individual patta & 30-year encumbrance certificate ready for verification',
      'Turnkey custom house construction packages available on your plot',
      'Clear boundary stones & streetlights across every avenue',
      'Composite plot + build home loan assistance with top banks',
    ],
    amenities: [
      '40 ft & 30 ft Roads',
      'Grand Entrance Arch',
      'Children’s Play Park',
      'Overhead Water Tank',
      'Stormwater Drains',
      '24/7 Security Cabin',
    ],
  },
  {
    id: 'courtyard-terraces',
    name: 'Courtyard Terraces',
    tagline: 'Boutique 3 BHK independent homes with warm stone & terracotta facade',
    category: 'Independent Home',
    listingBadge: 'Ongoing',
    status: 'ongoing',
    location: 'Vadavalli, Coimbatore',
    beds: '3 Beds',
    baths: '3 Baths',
    sqft: '1,680 Sq Ft',
    size: '1,680 sq.ft.',
    dimensions: '30 × 45 ft',
    price: 6850000,
    facing: 'East & West Facing',
    possession: 'Aug 2026',
    approvals: 'DTCP Approved',
    image: '/images/project-courtyard-homes.jpg',
    description:
      'Low-density independent residences designed around a sunlit courtyard near the Vadavalli hills, blending earthy stone cladding and heat-reflective roofs with modern interiors.',
    highlights: [
      '100% independent land ownership with zero monthly apartment fees',
      'Passive cooling courtyard layout & abundant natural ventilation',
      'Interior tile & paint customisation available during ongoing build',
      'Clean mountain breeze and sweet groundwater belt',
    ],
    amenities: [
      'Private Setback Garden',
      'Covered Car Parking',
      'Gated Community Entry',
      'Sump & Borewell Ready',
      'CCTV Street Coverage',
      'Park & Walking Track',
    ],
  },
  {
    id: 'skyline-residency',
    name: 'Skyline Residency Towers',
    tagline: 'Completed luxury residences in the heart of Peelamedu',
    category: 'Apartment',
    listingBadge: 'Completed',
    status: 'completed',
    location: 'Peelamedu, Coimbatore',
    beds: '3 Beds',
    baths: '3 Baths',
    sqft: '1,950 Sq Ft',
    size: '1,950 sq.ft.',
    dimensions: '2 & 3 BHK Units',
    price: 11500000,
    facing: 'East & North Facing',
    possession: 'Ready to Move',
    approvals: 'DTCP & Corporation Approved',
    image: '/images/skyline-towers.jpg',
    description:
      'Completed urban high-rise community offering immediate move-in, vibrant retail convenience at street level, and seamless connectivity to Peelamedu tech parks and hospitals.',
    highlights: [
      'Final 4 units available for immediate registration and possession',
      'High-speed elevators, access-controlled lobbies & video door phones',
      'Walking distance to colleges, supermarkets & arterial bus routes',
      'Approved by SBI, HDFC, ICICI & Axis Bank for quick loan sanction',
    ],
    amenities: [
      'Clubhouse & Lounge',
      '24/7 Security & CCTV',
      'Landscaped Podium',
      'Multi-Level Parking',
      'Backup Generator',
      'Indoor Games Room',
    ],
  },
]

export const amenitiesGallery = [
  {
    title: 'Resort-Style Clubhouse & Pool',
    subtitle: 'Sunlit poolside deck, lounge seating & weekend leisure',
    image: '/images/amenity-pool-clubhouse.jpg',
  },
  {
    title: '24/7 Smart Security',
    subtitle: 'HD perimeter CCTV, mobile monitoring & gated access',
    image: '/images/amenity-security.jpg',
  },
  {
    title: 'Children’s Park & Green Courts',
    subtitle: 'Safe traffic-free play zones surrounded by mature trees',
    image: '/images/amenity-kids-park.jpg',
  },
  {
    title: 'Smooth Handover & Documentation',
    subtitle: 'Verified parent deeds, clear agreements & timely keys',
    image: '/images/key-handover.jpg',
  },
]

export const services = [
  {
    id: 'plots',
    title: 'Clear-Title Plots',
    subtitle: 'Verified land options matched to your location and budget',
    description:
      'Guided shortlisting of DTCP/RERA-approved residential plots in Coimbatore with parent-document review and clear boundary verification.',
    idealFor: 'Buyers planning custom builds or long-term land value',
    features: [
      '30-year EC & parent deed legal checklist support',
      'Assisted site visits across key Coimbatore corridors',
      'Road width, groundwater & neighbourhood comparison',
      'Registration & patta transfer coordination',
    ],
  },
  {
    id: 'construction',
    title: 'House Construction',
    subtitle: 'End-to-end turnkey execution with transparent milestones',
    description:
      'From 2D/3D architectural plans and structural engineering to material selection and weekly progress photos, we build your independent home on schedule.',
    idealFor: 'Plot owners seeking stress-free turnkey quality construction',
    features: [
      'Custom architectural floor plans & 3D elevation previews',
      'Itemized Bill of Quantities (BOQ) with branded material specs',
      'Stage-wise quality inspections & weekly WhatsApp photo logs',
      'Dedicated site engineer from foundation to handover',
    ],
  },
  {
    id: 'villas',
    title: 'Ready & Ongoing Villas',
    subtitle: 'Thoughtfully planned residences in peaceful communities',
    description:
      'Explore 3 BHK and 4 BHK independent houses, apartments, and duplex villas designed for natural daylight, cross-ventilation, and lasting structural value.',
    idealFor: 'Families looking for move-in-ready or near-completion homes',
    features: [
      'Vaastu-aligned layouts with generous setbacks & parking',
      'Customisation options on tiles, paints & woodwork during build',
      'Complete utility setup — borewell, sump & EB connection',
      'Post-handover support for plumbing & waterproofing',
    ],
  },
  {
    id: 'home-loan',
    title: 'Home Loan Assistance',
    subtitle: 'Faster sanctions with SBI, HDFC, ICICI & Axis documentation prep',
    description:
      'We help structure your budget using our EMI planner, assemble legal and income documents, and coordinate directly with bank panels for smooth disbursement.',
    idealFor: 'Salaried and self-employed buyers seeking composite or home loans',
    features: [
      'Eligibility & EMI planning before you book a property',
      'Plot + construction composite loan guidance',
      'Complete legal opinion & valuation document pack',
      'Stage-linked disbursement follow-up with bank officers',
    ],
  },
]

export const constructionPackages = [
  {
    id: 'classic',
    name: 'Classic Build',
    ratePerSqFt: 2050,
    summary: 'Solid everyday specification with branded steel, cement, and vitrified tiles.',
  },
  {
    id: 'premium',
    name: 'Premium Signature',
    ratePerSqFt: 2350,
    summary: 'Upgraded teak main door, UPVC windows, anti-skid bath fittings & designer elevation.',
  },
  {
    id: 'luxury',
    name: 'Luxury Bespoke',
    ratePerSqFt: 2750,
    summary: 'Italian-finish flooring, architectural facade louvers, false ceilings & smart wiring.',
  },
]

export const whyChooseUs = [
  {
    title: 'Personalised guidance',
    description: 'We start with your needs and budget, then shortlist properties that genuinely fit—never pushing mismatched inventory.',
  },
  {
    title: 'Clear documentation',
    description: 'Parent deeds, DTCP/RERA approvals, and itemized estimates shared openly so your family and bank lawyer can verify everything.',
  },
  {
    title: 'Budget-first planning',
    description: 'Built-in tools like our EMI calculator and construction estimator help you plan commitments before signing anything.',
  },
  {
    title: 'Single point of contact',
    description: 'One dedicated team coordinating site visits, architecture, construction engineers, registration, and bank loan queries.',
  },
]

export const testimonials = [
  {
    name: 'Karthik & Priya Sundaram',
    project: 'Saravanampatti Villa Owners',
    quote:
      'What stood out with Dream Home Coimbatore was how transparent the paperwork and stage payments were. Every week we got clear progress photos, and our home loan went through smoothly.',
  },
  {
    name: 'Raghavan Nair',
    project: 'Custom House Construction',
    quote:
      'We already owned a plot and wanted a reliable team to build our 3 BHK home. From the initial 3D elevation to waterproofing checks and final handover, the execution stayed disciplined.',
  },
  {
    name: 'Meenakshi Venkatesh',
    project: 'Greenwood Avenue Plots',
    quote:
      'They patiently walked us through the encumbrance certificate, patta details, and road layout before we paid a token. Buying land felt calm and straightforward.',
  },
]

export const faqs = [
  {
    question: 'Do you assist with both plot purchase and house construction?',
    answer:
      'Yes. You can buy an approved residential plot, choose one of our ongoing or completed villas and apartments, or hire our turnkey construction team to design and build a custom home on a plot you already own.',
  },
  {
    question: 'Can I get a home loan for plots and construction?',
    answer:
      'Yes. Approved residential plots are eligible for plot loans and composite (plot + construction) loans from leading nationalized and private banks. Our team prepares the legal and technical document set for faster sanction.',
  },
  {
    question: 'How accurate is the EMI calculator on this website?',
    answer:
      'Our EMI calculator uses the standard reducing-balance amortization formula used by Indian banks. Actual monthly EMIs may vary slightly depending on your bank’s final sanctioned interest rate, processing fee, and insurance options.',
  },
  {
    question: 'How do I schedule a site visit in Coimbatore?',
    answer:
      'Click "Schedule a Visit" in the header or use the Contact page. Let us know your preferred day and projects of interest, and we will arrange a guided visit.',
  },
]
