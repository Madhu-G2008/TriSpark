export const DESIGN_STYLES = [
  { id: 'all', label: 'All Styles' },
  { id: 'Japandi', label: 'Japandi & Zen', count: 3 },
  { id: 'Scandinavian', label: 'Nordic Scandinavian', count: 4 },
  { id: 'Modern Minimalist', label: 'Modern Minimalist', count: 3 },
  { id: 'Warm Bohemian', label: 'Warm Bohemian', count: 3 },
  { id: 'Industrial Chic', label: 'Industrial Chic', count: 3 },
];

export const BUDGET_CATEGORIES = [
  { id: 'all', label: 'All Budgets' },
  { id: 'starter', label: 'Budget-Friendly (< $15,000)' },
  { id: 'mid', label: 'Mid-Range ($15,000 - $30,000)' },
  { id: 'premium', label: 'Complete Transformation ($30,000+)' },
];

export const ROOM_TYPES = [
  { id: 'all', label: 'All Room Types' },
  { id: 'Full Home', label: 'Full Home / Apartment' },
  { id: 'Living Room', label: 'Living & Dining' },
  { id: 'Master Bedroom', label: 'Master Sanctuary' },
  { id: 'Kitchen', label: 'Modular Kitchen' },
];

export const PROJECTS = [
  // ================= JAPANDI & ZEN (3 PROJECTS) =================
  {
    id: 'japandi-1',
    title: 'The Serene Japandi Haven',
    subtitle: 'Compact 2-BHK Apartment Transformation with Custom Oak Carpentry',
    style: 'Japandi',
    budgetCategory: 'mid',
    totalBudget: 18500,
    budgetFormatted: '$18,500',
    homeType: '2-BHK Apartment',
    roomType: 'Full Home',
    areaSqFt: 850,
    durationWeeks: 4,
    location: 'Oakridge Ridge, City View',
    tagline: 'Maximizing light & multi-functional hidden storage on a modest budget.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Combining clean Scandinavian lines with Japanese organic wabi-sabi aesthetics, we delivered custom plywood built-ins, warm concealed LED cove lighting, and space-saving folding desks within their exact budget.',
    clientName: 'Elena & Marcus Vance',
    clientRole: 'Tech Professional & Graphic Designer',
    clientQuote: 'TriSpark transformed our dark 850 sq ft flat into a serene oasis. Delivered 3 days early and right on budget!',
    keyHighlights: [
      'Custom floor-to-ceiling slatted wood partition',
      'Concealed dining bench with storage drawers',
      'Muted terracotta accent walls & beige linen',
      'Smart dimmable ambient LED lighting scheme'
    ],
    itemizedBreakdown: [
      { category: 'Custom Modular Carpentry & Storage', amount: 8200, percentage: '44%' },
      { category: 'Modular Kitchen Refurbishment', amount: 4100, percentage: '22%' },
      { category: 'Soft Furnishings & Lighting', amount: 2800, percentage: '15%' },
      { category: 'Civil Painting & Touchups', amount: 2000, percentage: '11%' },
      { category: 'Design Fee & Site Supervision', amount: 1400, percentage: '8%' }
    ]
  },
  {
    id: 'japandi-2',
    title: 'Wabi-Sabi Minimalist Bedroom Suite',
    subtitle: 'Low Platform Oak Bed with Shoji-Inspired Storage Sliders',
    style: 'Japandi',
    budgetCategory: 'starter',
    totalBudget: 9800,
    budgetFormatted: '$9,800',
    homeType: '1-BHK Condo',
    roomType: 'Master Bedroom',
    areaSqFt: 340,
    durationWeeks: 2,
    location: 'Zenith Pines, Block B',
    tagline: 'Tactile textured walls, low platform bedding, and concealed wardrobe paneling.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed to maximize restful sleep and natural ventilation, this bedroom makeover incorporated a custom white oak platform bed with integrated side tables, micro-cement feature wall, and soft linen drapes.',
    clientName: 'Hiroshi & Maya Sato',
    clientRole: 'Product Architect',
    clientQuote: 'Waking up in this room feels like staying in a Kyoto boutique hotel. The fixed price gave us total peace of mind.',
    keyHighlights: [
      'Custom solid oak platform bed frame',
      'Micro-cement plaster feature wall',
      'Concealed warm LED headboard cove lighting',
      'Shoji-inspired translucent closet sliders'
    ],
    itemizedBreakdown: [
      { category: 'Platform Bed & Wardrobe Carpentry', amount: 4800, percentage: '49%' },
      { category: 'Micro-cement & Wall Plastering', amount: 2200, percentage: '22%' },
      { category: 'Soft Linen Drapery & Lighting', amount: 1600, percentage: '16%' },
      { category: 'Design & Installation Supervision', amount: 1200, percentage: '13%' }
    ]
  },
  {
    id: 'japandi-3',
    title: 'The Bamboo & Stone Compact Dining Nook',
    subtitle: 'Space-Optimized Eat-in Kitchen & Banquette Seating',
    style: 'Japandi',
    budgetCategory: 'starter',
    totalBudget: 12400,
    budgetFormatted: '$12,400',
    homeType: '2-BHK Flat',
    roomType: 'Living Room',
    areaSqFt: 450,
    durationWeeks: 3,
    location: 'Gardenia Crest',
    tagline: 'Curved wooden arches, stone pendant lights, and built-in banquette storage.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Transforming a cramped dining area into a high-capacity family gathering spot using built-in wall-anchored oak banquettes, travertino table top, and ceramic pendant lighting.',
    clientName: 'Kenji & Sarah Miller',
    clientRole: 'Biotech Researcher',
    clientQuote: 'We gained seating for 6 people in a space that previously barely fit 2 chairs! Incredible layout optimization.',
    keyHighlights: [
      'Built-in oak bench with lift-up storage bins',
      'Travertine composite dining tabletop',
      'Clay pendant lights with dimmable warm bulbs',
      'Acoustic felt wall paneling'
    ],
    itemizedBreakdown: [
      { category: 'Custom Bench & Banquette Carpentry', amount: 5600, percentage: '45%' },
      { category: 'Travertine Table & Dining Chairs', amount: 3200, percentage: '26%' },
      { category: 'Pendant Lights & Wall Acoustics', amount: 2100, percentage: '17%' },
      { category: 'Labor & Project Management', amount: 1500, percentage: '12%' }
    ]
  },

  // ================= NORDIC SCANDINAVIAN (4 PROJECTS) =================
  {
    id: 'scandi-1',
    title: 'Nordic Sunlit Loft Sanctuary',
    subtitle: 'Bright & Airy 1-BHK Loft for Budget Renovators',
    style: 'Scandinavian',
    budgetCategory: 'starter',
    totalBudget: 11200,
    budgetFormatted: '$11,200',
    homeType: '1-BHK Loft',
    roomType: 'Full Home',
    areaSqFt: 620,
    durationWeeks: 3,
    location: 'Maplewood Green',
    tagline: 'Pastel palettes, oak wood veneers, and smart space hacks under $12k.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed for a first-time homebuyer, this project prioritized budget efficiency without sacrificing style. We preserved existing flooring while introducing Scandinavian pastel accent walls, floating birch open shelving, and energy-efficient lighting.',
    clientName: 'Sophia Lin',
    clientRole: 'First-time Homeowner & Educator',
    clientQuote: 'I was afraid high-end interior design was out of my reach. TriSpark gave me a 3D preview and stuck strictly to my $12,000 savings cap.',
    keyHighlights: [
      'Birch plywood open wall shelving unit',
      'Sage green accent feature wall',
      'Mustard yellow armchair focal point',
      'Space-maximizing sliding bedroom door'
    ],
    itemizedBreakdown: [
      { category: 'Furniture & Soft Decor', amount: 4800, percentage: '43%' },
      { category: 'Wall Paint & Decorative Wood Accents', amount: 2600, percentage: '23%' },
      { category: 'Modular Storage Modules', amount: 2300, percentage: '21%' },
      { category: 'Design & Procurement Fee', amount: 1500, percentage: '13%' }
    ]
  },
  {
    id: 'scandi-2',
    title: 'The Pastel Birch Modern Kitchen',
    subtitle: 'Budget Modular Kitchen Refurbishment in 14 Days',
    style: 'Scandinavian',
    budgetCategory: 'starter',
    totalBudget: 8500,
    budgetFormatted: '$8,500',
    homeType: '2-BHK Apartment',
    roomType: 'Kitchen',
    areaSqFt: 180,
    durationWeeks: 2,
    location: 'Riverfront Terraces',
    tagline: 'Quick 2-week transformation featuring soft oak laminate & quartz countertops.',
    rating: 4.8,
    beforeImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'We refaced existing dark kitchen cabinets with anti-fingerprint matte white finish, added Scandinavian light oak open shelving, subway tile backsplash, and high-efficiency under-cabinet LED strip lights.',
    clientName: 'Daniel Kim',
    clientRole: 'Data Scientist',
    clientQuote: 'Only 2 weeks from tear-out to final cooking! Zero hassle, super clean work.',
    keyHighlights: [
      'Anti-fingerprint matte laminate cabinet doors',
      'White ceramic subway tile splash wall',
      'Soft-close Blum drawer hardware',
      'Integrated spice pull-out and tall pantry unit'
    ],
    itemizedBreakdown: [
      { category: 'Modular Cabinets & Refacing', amount: 4500, percentage: '53%' },
      { category: 'Quartz Countertop & Backsplash', amount: 2200, percentage: '26%' },
      { category: 'Plumbing Fixtures & Electrical', amount: 1000, percentage: '12%' },
      { category: 'Installation & Design Fee', amount: 800, percentage: '9%' }
    ]
  },
  {
    id: 'scandi-3',
    title: 'Scandinavian Living & Home Office Hybrid',
    subtitle: 'Multi-functional Work-from-Home Setup in 2-BHK Layout',
    style: 'Scandinavian',
    budgetCategory: 'mid',
    totalBudget: 16400,
    budgetFormatted: '$16,400',
    homeType: '2-BHK Apartment',
    roomType: 'Living Room',
    areaSqFt: 580,
    durationWeeks: 4,
    location: 'Nordic Park Row',
    tagline: 'Ergonomic dual-desk joinery, wool area rugs, and floating book ledges.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed for a remote-working couple who needed dedicated desk setups integrated into their main living room without making the space feel like a corporate office.',
    clientName: 'Lukas & Astrid Lindqvist',
    clientRole: 'UX Researcher & Software Architect',
    clientQuote: 'The hidden cable management channels and floating birch desks made working from home a pure joy.',
    keyHighlights: [
      'Dual floating birch desk modules',
      'Built-in cable management raceways',
      'Soft pastel blue wall color blocking',
      'Natural wool woven floor rug'
    ],
    itemizedBreakdown: [
      { category: 'Desk & Shelving Modular Joinery', amount: 7200, percentage: '44%' },
      { category: 'Ergonomic Seating & Living Furniture', amount: 4800, percentage: '29%' },
      { category: 'Painting & Electrical Points', amount: 2600, percentage: '16%' },
      { category: 'Design & Site Management', amount: 1800, percentage: '11%' }
    ]
  },
  {
    id: 'scandi-4',
    title: 'Bright Nordic Nursery & Kids Oasis',
    subtitle: 'Non-Toxic Pastel Playroom & Convertible Modular Storage',
    style: 'Scandinavian',
    budgetCategory: 'starter',
    totalBudget: 7900,
    budgetFormatted: '$7,900',
    homeType: '3-BHK House',
    roomType: 'Master Bedroom',
    areaSqFt: 280,
    durationWeeks: 2,
    location: 'Pine Valley Heights',
    tagline: 'Child-safe curved furniture edges, low-VOC paint, and grow-with-me storage.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A cozy nursery space crafted with non-toxic organic paints, rounded birch play tables, and modular toy cubbies that adapt as the child grows.',
    clientName: 'Clara & Nils Berg',
    clientRole: 'Pediatric Nurse & Teacher',
    clientQuote: 'Safe, beautiful, and completely toxin-free! TriSpark listened to all our safety requirements.',
    keyHighlights: [
      'Low-VOC zero-odor mint paint',
      'Rounded corner birch furniture',
      'Modular wall cubby storage',
      'Soft cotton washable play mat'
    ],
    itemizedBreakdown: [
      { category: 'Modular Toy & Clothes Storage', amount: 3600, percentage: '46%' },
      { category: 'Non-toxic Painting & Wall Art', amount: 2200, percentage: '28%' },
      { category: 'Lighting & Soft Decor', amount: 1200, percentage: '15%' },
      { category: 'Design Consultation', amount: 900, percentage: '11%' }
    ]
  },

  // ================= MODERN MINIMALIST (3 PROJECTS) =================
  {
    id: 'modern-1',
    title: 'Minimalist Monochromatic Villa',
    subtitle: 'Luxury Modern Aesthetics Crafted for Budget Efficiency',
    style: 'Modern Minimalist',
    budgetCategory: 'premium',
    totalBudget: 34500,
    budgetFormatted: '$34,500',
    homeType: '3-BHK Duplex Villa',
    roomType: 'Full Home',
    areaSqFt: 1650,
    durationWeeks: 7,
    location: 'Emerald Estate',
    tagline: 'Seamless handleless cabinetry, Italian porcelain tiling, and smart home automation.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A comprehensive full-house renovation featuring flush magnetic door frames, seamless micro-top kitchen counter, integrated app-controlled ambient lighting, and bespoke minimalist master wardrobe system.',
    clientName: 'Karan & Ananya Desai',
    clientRole: 'Fintech Founder & Physician',
    clientQuote: 'TriSpark proved that true modern elegance does not require paying inflated agency markups. Transparency was top tier.',
    keyHighlights: [
      'Handleless push-to-open high gloss wardrobe paneling',
      'Quartz stone waterfall kitchen island with hidden pops',
      'Floating staircase with concealed LED under-treads',
      'Integrated app-controlled smart lighting scene controls'
    ],
    itemizedBreakdown: [
      { category: 'High-end Modular Kitchen & Appliances', amount: 12500, percentage: '36%' },
      { category: 'Whole-house Custom Joinery & Storage', amount: 11200, percentage: '32%' },
      { category: 'Lighting, Civil Tile Replacement & Electrical', amount: 6800, percentage: '20%' },
      { category: 'Design, Site Engineering & Supervision', amount: 4000, percentage: '12%' }
    ]
  },
  {
    id: 'modern-2',
    title: 'The Graphite Architectural Condo',
    subtitle: 'Matte Black Fixtures & Floor-to-Ceiling Glass Partitions',
    style: 'Modern Minimalist',
    budgetCategory: 'mid',
    totalBudget: 24800,
    budgetFormatted: '$24,800',
    homeType: '2-BHK Condo',
    roomType: 'Living Room',
    areaSqFt: 890,
    durationWeeks: 5,
    location: 'Metropolitan Horizon',
    tagline: 'Architectural fluted glass, slate gray micro-top, and recessed track lights.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Creating a striking modern aesthetic with black anodized aluminum framing, smoked glass partitions, hidden pantry storage, and monochromatic gray palette.',
    clientName: 'Victor & Zoe Thorne',
    clientRole: 'Creative Director',
    clientQuote: 'Clean lines, zero clutter, and absolute structural precision. Exceeded our expectations!',
    keyHighlights: [
      'Smoked fluted glass sliding partitions',
      'Matte black architectural track lights',
      'Flush push-latch media storage unit',
      'Concrete micro-cement flooring finish'
    ],
    itemizedBreakdown: [
      { category: 'Glass & Anodized Steel Fabrication', amount: 9800, percentage: '40%' },
      { category: 'Micro-cement Flooring & Media Unit', amount: 7200, percentage: '29%' },
      { category: 'Architectural Lighting & Controls', amount: 4800, percentage: '19%' },
      { category: 'Turn-key Project Management', amount: 3000, percentage: '12%' }
    ]
  },
  {
    id: 'modern-3',
    title: 'Seamless Modern Master Bathroom Suite',
    subtitle: 'Floating Double Vanity & Frameless Glass Walk-in Shower',
    style: 'Modern Minimalist',
    budgetCategory: 'starter',
    totalBudget: 13500,
    budgetFormatted: '$13,500',
    homeType: '3-BHK House',
    roomType: 'Master Sanctuary',
    areaSqFt: 140,
    durationWeeks: 3,
    location: 'Skyline Overlook',
    tagline: 'Large-format porcelain slabs, thermostatic rain shower, and anti-fog LED mirror.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Transforming a dated bathroom into a hotel-grade spa experience with large-format Italian porcelain tiles, wall-hung toilet, and ambient backlight mirror.',
    clientName: 'Gabriel & Mia Ross',
    clientRole: 'Investment Banker',
    clientQuote: 'It feels like walking into a luxury spa every morning. Zero water leakage issues and top quality fittings.',
    keyHighlights: [
      'Large format 120x60cm porcelain slabs',
      'Wall-hung double quartz vanity',
      'Thermostatic rainfall shower column',
      'Touch-controlled anti-fog LED mirror'
    ],
    itemizedBreakdown: [
      { category: 'Porcelain Tiling & Civil Waterproofing', amount: 5800, percentage: '43%' },
      { category: 'Vanity, Mirrors & Storage Cabinets', amount: 3800, percentage: '28%' },
      { category: 'Plumbing Fixtures & Glass Enclosure', amount: 2500, percentage: '19%' },
      { category: 'Installation & Supervision', amount: 1400, percentage: '10%' }
    ]
  },

  // ================= WARM BOHEMIAN (3 PROJECTS) =================
  {
    id: 'boho-1',
    title: 'The Organic Earth Boho Home',
    subtitle: 'Warm Terracotta, Rattan Touches & Botanical Nooks',
    style: 'Warm Bohemian',
    budgetCategory: 'starter',
    totalBudget: 14800,
    budgetFormatted: '$14,800',
    homeType: '2-BHK Suburban House',
    roomType: 'Full Home',
    areaSqFt: 920,
    durationWeeks: 4,
    location: 'Sunnyvale Park',
    tagline: 'Relaxed bohemian textures, natural cane furniture, and warm earthy tones.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed for a young family seeking a soulful, child-friendly atmosphere. We incorporated natural rattan cabinet inserts, curved clay arches, easy-clean washable linen fabrics, and indoor planters.',
    clientName: 'Priya & Rohan Mehta',
    clientRole: 'Product Manager & Content Strategist',
    clientQuote: 'We wanted a warm home filled with light and personality. TriSpark gave us exact itemized prices before we spent a single dollar.',
    keyHighlights: [
      'Handcrafted cane wardrobe shutters and sideboard',
      'Terracotta color-blocked arch headboard wall art',
      'Eco-friendly low-VOC paint and natural jute rugs',
      'Custom balcony greenery garden nook'
    ],
    itemizedBreakdown: [
      { category: 'Rattan & Custom Wood Storage', amount: 5900, percentage: '40%' },
      { category: 'Decor, Rugs & Soft Furnishings', amount: 4200, percentage: '28%' },
      { category: 'Paint & Clay Texture Walls', amount: 2700, percentage: '18%' },
      { category: 'Project Management & Consultation', amount: 2000, percentage: '14%' }
    ]
  },
  {
    id: 'boho-2',
    title: 'Terracotta Sunroom & Balcony Lounge',
    subtitle: 'Clay Tiles, Rattan Hanging Chairs & Hanging Greenery',
    style: 'Warm Bohemian',
    budgetCategory: 'starter',
    totalBudget: 6800,
    budgetFormatted: '$6,800',
    homeType: '2-BHK Flat',
    roomType: 'Living Room',
    areaSqFt: 220,
    durationWeeks: 2,
    location: 'Verdant Terrace',
    tagline: 'Handmade clay floor tiles, swing chairs, and weather-resistant teak deck.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Transforming an uninspired outdoor balcony into an all-weather bohemian sanctuary featuring interlocking teak decking tiles, rattan swing chair, and drip-irrigated planters.',
    clientName: 'Maya & Oliver Vance',
    clientRole: 'Landscape Designer',
    clientQuote: 'Our favorite coffee spot in the house! The artificial turf and rattan seating turn every morning into a holiday.',
    keyHighlights: [
      'Interlocking teak outdoor deck tiles',
      'Suspended natural rattan egg swing chair',
      'Warm ambient string lanterns',
      'Vertical wall planter framework'
    ],
    itemizedBreakdown: [
      { category: 'Teak Decking & Wall Planters', amount: 3100, percentage: '46%' },
      { category: 'Rattan Swing & Outdoor Seating', amount: 2200, percentage: '32%' },
      { category: 'Lighting & Accessories', amount: 900, percentage: '13%' },
      { category: 'Installation Fee', amount: 600, percentage: '9%' }
    ]
  },
  {
    id: 'boho-3',
    title: 'Soulful Bohemian Master Bedroom',
    subtitle: 'Rattan Headboard, Clay Texture Walls & Linen Bedding',
    style: 'Warm Bohemian',
    budgetCategory: 'mid',
    totalBudget: 15200,
    budgetFormatted: '$15,200',
    homeType: '3-BHK Villa',
    roomType: 'Master Sanctuary',
    areaSqFt: 410,
    durationWeeks: 3,
    location: 'Boho Creek Estate',
    tagline: 'Woven wicker pendant lights, natural clay arches, and custom cane vanity.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Crafting a warm, tactile retreat using arched terracotta feature wall painting, custom cane woven wardrobe doors, and hand-loomed macrame textiles.',
    clientName: 'Siddharth & Nina Roy',
    clientRole: 'Travel Photographer',
    clientQuote: 'Brings together our global travel treasures into a beautiful, organized sanctuary.',
    keyHighlights: [
      'Custom woven cane wardrobe shutters',
      'Terracotta clay painted wall arch',
      'Wicker basket pendant chandelier',
      'Jute and wool braided floor rug'
    ],
    itemizedBreakdown: [
      { category: 'Cane Wardrobe & Vanity Joinery', amount: 6800, percentage: '45%' },
      { category: 'Textiles, Rugs & Bedding Sourcing', amount: 4200, percentage: '28%' },
      { category: 'Wall Paint & Plaster Arches', amount: 2400, percentage: '16%' },
      { category: 'Supervision & Sourcing Fee', amount: 1800, percentage: '11%' }
    ]
  },

  // ================= INDUSTRIAL CHIC (3 PROJECTS) =================
  {
    id: 'industrial-1',
    title: 'Urban Industrial Living Suite',
    subtitle: 'Exposed Brick & Matte Black Accents in Modern Condo',
    style: 'Industrial Chic',
    budgetCategory: 'mid',
    totalBudget: 22400,
    budgetFormatted: '$22,400',
    homeType: '3-BHK Condo',
    roomType: 'Living Room',
    areaSqFt: 1100,
    durationWeeks: 5,
    location: 'Downtown Heights',
    tagline: 'Bold, tactile textures, track lighting, and concrete-finish feature walls.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Transforming a cookie-cutter living room into an edgy industrial loft space. Features exposed brick wallpaper with tactile texture, matte metal frame shelving, leather lounge seating, and custom industrial lighting.',
    clientName: 'David & Aris Sterling',
    clientRole: 'Architect & Software Lead',
    clientQuote: 'TriSpark managed the entire renovation while we were working full-time. The 3D render match was incredible!',
    keyHighlights: [
      'Custom black steel divider frame with warm glass fluting',
      'Concrete micro-cement media wall unit',
      'Cognac leather sectional sofa and rustic teak table',
      'Smart grid track lighting scheme'
    ],
    itemizedBreakdown: [
      { category: 'Steel & Glass Custom Fabrications', amount: 7800, percentage: '35%' },
      { category: 'Micro-cement & Texture Wall Treatments', amount: 5600, percentage: '25%' },
      { category: 'Designer Leather & Lighting Assets', amount: 5200, percentage: '23%' },
      { category: 'Execution & Contracting Labor', amount: 3800, percentage: '17%' }
    ]
  },
  {
    id: 'industrial-2',
    title: 'The Steel & Reclaimed Wood Kitchen',
    subtitle: 'Industrial Kitchen Island with Hanging Metal Glass Rack',
    style: 'Industrial Chic',
    budgetCategory: 'mid',
    totalBudget: 19500,
    budgetFormatted: '$19,500',
    homeType: '2-BHK Apartment',
    roomType: 'Kitchen',
    areaSqFt: 240,
    durationWeeks: 3,
    location: 'Ironworks District',
    tagline: 'Black stainless steel, reclaimed teak timber, and Edison bulb pendants.',
    rating: 4.9,
    beforeImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Combining black steel cabinetry with warm reclaimed teak butcher block counters, open metal wire racks, and industrial pendant light fixtures.',
    clientName: 'Marcus & Liam Brody',
    clientRole: 'Restaurateur & Chef',
    clientQuote: 'Professional culinary durability combined with incredible loft style. Outstanding work!',
    keyHighlights: [
      'Black matte steel cabinet fronts',
      'Reclaimed teak wood island countertop',
      'Overhead metal glass & utensil rack',
      'Industrial cage pendant lighting'
    ],
    itemizedBreakdown: [
      { category: 'Steel Cabinetry & Island Joinery', amount: 9200, percentage: '47%' },
      { category: 'Teak Countertops & Open Racks', amount: 4800, percentage: '25%' },
      { category: 'Commercial Plumbing & Fixtures', amount: 3500, percentage: '18%' },
      { category: 'Installation Supervision', amount: 2000, percentage: '10%' }
    ]
  },
  {
    id: 'industrial-3',
    title: 'Industrial Workspace Studio',
    subtitle: 'Raw Concrete Wall Panels & Exposed Iron Pipe Shelving',
    style: 'Industrial Chic',
    budgetCategory: 'starter',
    totalBudget: 11800,
    budgetFormatted: '$11,800',
    homeType: '1-BHK Studio',
    roomType: 'Living Room',
    areaSqFt: 510,
    durationWeeks: 3,
    location: 'Foundry Lofts',
    tagline: 'Cast iron pipe desk supports, distressed leather, and concrete wall tiles.',
    rating: 5.0,
    beforeImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Maximizing a 510 sq ft open studio with custom black iron pipe shelving, distressed leather armchair, and industrial track spotlighting.',
    clientName: 'Alex Mercer',
    clientRole: 'Sound Engineer',
    clientQuote: 'Extremely functional, masculine aesthetic that fits my music gear seamlessly.',
    keyHighlights: [
      'Custom black iron pipe wall shelving',
      'Concrete tile feature wall backdrop',
      'Vintage Edison bulb track lighting',
      'Acoustic insulation paneling'
    ],
    itemizedBreakdown: [
      { category: 'Pipe Shelving & Desk Fabrication', amount: 5200, percentage: '44%' },
      { category: 'Concrete Tiles & Wall Insulation', amount: 3400, percentage: '29%' },
      { category: 'Track Lighting & Electrical', amount: 1800, percentage: '15%' },
      { category: 'Design & Labor Fee', amount: 1400, percentage: '12%' }
    ]
  }
];
