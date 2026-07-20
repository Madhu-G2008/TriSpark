export const PRICING_PACKAGES = [
  {
    id: 'essential',
    name: 'Essential Revamp',
    badge: 'Popular for First-Time Renovators',
    tagline: 'Ideal for 1-BHK & 2-BHK apartments needing fresh aesthetics, smart storage & high durability.',
    startingPrice: '$8,500',
    priceValue: 8500,
    priceNote: 'Fixed cost per typical 2-BHK layout',
    recommendedFor: 'Homeowners seeking immediate aesthetic upgrade with zero civil changes.',
    features: [
      'Full 3D Visual Render & Spatial Layout Plan',
      'Modular Storage Units (Living & Master Bedroom)',
      'Designer Wall Accent Painting & Soft Decor Selection',
      'Lighting Layout & Fixture Procurement Assistance',
      'Dedicated Site Supervisor & 4-Week Fast Handover',
      '1-Year TriSpark Craftsmanship Warranty'
    ],
    popular: false,
    ctaText: 'Calculate Estimate'
  },
  {
    id: 'signature',
    name: 'Signature Japandi / Scandi',
    badge: 'Best Value & Most Requested',
    tagline: 'Complete turn-key transformation with custom wood joinery, modular kitchen & smart lighting.',
    startingPrice: '$16,900',
    priceValue: 16900,
    priceNote: 'Turn-key pricing for 2-BHK / 3-BHK',
    recommendedFor: 'Couples & families wanting cohesive designer homes with built-in storage.',
    features: [
      'Everything in Essential Revamp, PLUS:',
      'Custom Oak/Walnut Plywood Joinery & Partitioning',
      'Complete Modular Kitchen with Soft-Close Hardware',
      'False Ceiling & Ambient Concealed LED Cove Lighting',
      'Custom Window Blinds, Curtains & Rug Curation',
      'Material Board Physical Touch & Feel Samples',
      '3-Year Craftsmanship Warranty + 10-Year Hardware Guarantee'
    ],
    popular: true,
    ctaText: 'Book Signature Consultation'
  },
  {
    id: 'bespoke',
    name: 'Bespoke Luxury Transformation',
    badge: 'Full Architectural Interior Upgrade',
    tagline: 'For spacious condos & villas requiring complete structural reimagining, marble/quartz, and automation.',
    startingPrice: '$29,500',
    priceValue: 29500,
    priceNote: 'Custom quote based on square footage',
    recommendedFor: 'Large villas, luxury duplexes, and complete overhaul projects.',
    features: [
      'Everything in Signature Package, PLUS:',
      'Full Civil Structural Reconfiguration & Electrical Upgrades',
      'Italian Porcelain / Marble Countertops & Micro-cement Bathrooms',
      'Integrated Smart Home Lighting & Climate Controls',
      'Custom Italian-style Walk-in Closet & Wardrobes',
      'Senior Lead Designer Direct Assignment',
      '5-Year Comprehensive Studio Guarantee'
    ],
    popular: false,
    ctaText: 'Request Bespoke Estimate'
  }
];

export const CALCULATOR_ROOM_PRICING = {
  propertyTypes: [
    { id: '1bhk', label: '1-BHK Flat (500 - 650 sq ft)', multiplier: 0.85, baseCost: 7500 },
    { id: '2bhk', label: '2-BHK Flat (750 - 1000 sq ft)', multiplier: 1.0, baseCost: 12500 },
    { id: '3bhk', label: '3-BHK Flat / House (1100 - 1500 sq ft)', multiplier: 1.45, baseCost: 18500 },
    { id: 'villa', label: 'Villa / Duplex (1800+ sq ft)', multiplier: 2.1, baseCost: 28000 }
  ],
  roomsSelection: [
    { id: 'living', name: 'Living & Dining Room', cost: 4500, desc: 'Media wall, sofa layout, dining table & accent lighting' },
    { id: 'master_bed', name: 'Master Bedroom', cost: 3800, desc: 'Floor-to-ceiling wardrobe, bed frame & mood lighting' },
    { id: 'guest_bed', name: 'Second / Guest Bedroom', cost: 2800, desc: 'Compact wardrobe, study desk & soft furnishings' },
    { id: 'kitchen', name: 'Modular Kitchen Upgrade', cost: 4800, desc: 'Cabinets, quartz counter, sink & splash tiles' },
    { id: 'balcony', name: 'Balcony / Outdoor Lounge', cost: 1200, desc: 'Decking tile, hanging planters & cozy seating' }
  ],
  styleTiers: [
    { id: 'essential', label: 'Essential Budget Tier', addPercentage: 0, desc: 'High-grade laminates, clean minimalist finish' },
    { id: 'japandi', label: 'Signature Japandi / Scandi', addPercentage: 0.20, desc: 'Natural veneers, slatted wood, soft curved arches' },
    { id: 'premium', label: 'Luxury Modern Finish', addPercentage: 0.45, desc: 'Micro-cement, fluted glass, smart LED automation' }
  ]
};

export const ZERO_HIDDEN_FEE_PLEDGE = [
  {
    title: '100% Fixed Price Contract',
    description: 'The price on your signed agreement is the exact final price. We absorb any vendor price increases.'
  },
  {
    title: 'Transparent Itemized Bill',
    description: 'Every screw, laminate sq ft, and labor hour is listed clearly in your client portal before execution starts.'
  },
  {
    title: 'No Surprise Designer Add-ons',
    description: '3D renders, site visits, and material sourcing consultations are all included free of charge.'
  },
  {
    title: 'On-Time Handover Penalty Credit',
    description: 'If we delay past our committed deadline, we credit you $100 for every single day delayed.'
  }
];
