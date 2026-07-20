export const STYLE_QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "When you step into your ideal living room, what is the first thing you want to feel?",
    subtitle: "Select the atmosphere that resonates most with your lifestyle.",
    options: [
      {
        text: "Calm, uncluttered zen with natural oak wood & organic textures",
        styleMatch: "Japandi",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Bright, airy Nordic light with cozy textiles & pastel accents",
        styleMatch: "Scandinavian",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Ultra-sleek handleless surfaces, sharp lines & hidden storage",
        styleMatch: "Modern Minimalist",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Warm terracotta, lush indoor plants & earthy bohemian warmth",
        styleMatch: "Warm Bohemian",
        image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: 2,
    question: "What is your primary goal for your home renovation?",
    subtitle: "Help us understand your key priority.",
    options: [
      {
        text: "Maximizing storage & space efficiency in a compact layout",
        styleMatch: "Japandi",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Refreshing aesthetics quickly on a tight budget",
        styleMatch: "Scandinavian",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Creating a high-end luxury feel without paying exorbitant designer fees",
        styleMatch: "Modern Minimalist",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Crafting a cozy, kid-friendly home filled with natural tactile materials",
        styleMatch: "Warm Bohemian",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: 3,
    question: "What color palette attracts your eyes standardly?",
    subtitle: "Colors define how your home reflects light and mood.",
    options: [
      {
        text: "Muted stone, warm beige, soft cream & raw oak",
        styleMatch: "Japandi",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Crisp white, dusty sage green & light pine",
        styleMatch: "Scandinavian",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Monochromatic graphite, warm gray & matte black hardware",
        styleMatch: "Modern Minimalist",
        image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "Terracotta clay, warm ochre, rattan cane & olive greens",
        styleMatch: "Warm Bohemian",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: 4,
    question: "What is your comfortable target renovation budget?",
    subtitle: "We tailor our recommendations to fit your financial comfort zone.",
    options: [
      {
        text: "Under $15,000 (Smart & Budget-Friendly Revamp)",
        budgetCategory: "starter",
        styleMatch: "Scandinavian",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "$15,000 - $25,000 (Complete Turn-key Modern Makeover)",
        budgetCategory: "mid",
        styleMatch: "Japandi",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
      },
      {
        text: "$25,000 - $40,000+ (Full Luxury Custom Architectural Transformation)",
        budgetCategory: "premium",
        styleMatch: "Modern Minimalist",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
      }
    ]
  }
];

export const STYLE_DESCRIPTIONS = {
  Japandi: {
    title: 'Japandi & Zen Harmony',
    tagline: 'The perfect fusion of Scandinavian functionality and Japanese rustic minimalism.',
    accentColor: '#9A6B44',
    estBudgetRange: '$14,000 - $22,000',
    keyFeatures: ['Slatted oak partitions', 'Handleless custom joinery', 'Muted stone & warm linen', 'Concealed LED mood lighting'],
    matchedProjectId: 'japandi-1'
  },
  Scandinavian: {
    title: 'Nordic Scandinavian Light',
    tagline: 'Bright, functional spaces filled with natural light, pastel tones, and warm birch wood.',
    accentColor: '#4B6B58',
    estBudgetRange: '$10,000 - $16,000',
    keyFeatures: ['Birch open shelving', 'Sage & pastel feature walls', 'Comfortable textiles', 'Maximum daylight optimization'],
    matchedProjectId: 'scandi-1'
  },
  'Modern Minimalist': {
    title: 'Modern Minimalist Elegance',
    tagline: 'Clean architectural lines, sleek handleless surfaces, and high-end luxury feel.',
    accentColor: '#0D0E11',
    estBudgetRange: '$24,000 - $38,000',
    keyFeatures: ['Push-to-open flush cabinets', 'Quartz waterfall island', 'Monochromatic tones', 'Smart home automation'],
    matchedProjectId: 'modern-1'
  },
  'Warm Bohemian': {
    title: 'Warm Organic Bohemian',
    tagline: 'Earthy, relaxed textures featuring rattan cane, clay terracotta, and lush greenery.',
    accentColor: '#C86D51',
    estBudgetRange: '$12,000 - $18,000',
    keyFeatures: ['Handcrafted rattan cabinet inserts', 'Terracotta arch feature walls', 'Natural jute rugs', 'Indoor plant nooks'],
    matchedProjectId: 'boho-1'
  }
};
