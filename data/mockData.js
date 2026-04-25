export const creatorFormOptions = {
  niches: ["Beauty", "Fitness", "Tech", "Food", "Lifestyle"],
  goals: ["Grow audience", "Land brand deals", "Launch a product", "Boost engagement"]
};

export const creatorStrategyTemplates = {
  Beauty: {
    focus: "Turn beauty expertise into repeatable short-form education with conversion-ready partner slots.",
    tone: "Polished, punchy, trust-building",
    growthInsights: [
      {
        label: "High-retention format",
        value: "Ingredient breakdowns retain 32% longer than product-only posts."
      },
      {
        label: "Audience unlock",
        value: "Your audience responds strongest to affordable premium skincare and GRWM routines."
      },
      {
        label: "Monetization angle",
        value: "Bundle tutorial content with product comparison reels to create natural sponsor inventory."
      }
    ],
    weeklyPlan: [
      { day: "Monday", title: "Myth-busting skincare reel", channel: "Instagram Reels" },
      { day: "Tuesday", title: "Morning routine carousel", channel: "Instagram" },
      { day: "Wednesday", title: "Top 3 products under $40", channel: "TikTok" },
      { day: "Thursday", title: "Audience Q&A stories", channel: "Instagram Stories" },
      { day: "Friday", title: "Sponsored slot: serum test drive", channel: "TikTok + IG" }
    ],
    contentIdeas: [
      {
        title: "The ingredient label cheat sheet",
        summary: "A save-worthy reel explaining what niacinamide, peptides, and ceramides actually do.",
        impact: "Expected to drive saves and follows"
      },
      {
        title: "3-day glow routine challenge",
        summary: "A mini-series that encourages viewers to follow along and tag friends.",
        impact: "Boosts repeat viewing"
      },
      {
        title: "Luxury vs affordable showdown",
        summary: "Side-by-side results that set up sponsor-friendly recommendations.",
        impact: "Strong partner conversion hook"
      }
    ],
    suggestedDeals: [
      {
        brand: "Everdew Skincare",
        fit: "94% fit",
        angle: "Hydration campaign with routine-led storytelling"
      },
      {
        brand: "Halo Beauty Lab",
        fit: "89% fit",
        angle: "Ingredient education + creator code offer"
      },
      {
        brand: "Luma Mirror",
        fit: "82% fit",
        angle: "Desk setup integration for GRWM content"
      }
    ]
  },
  Fitness: {
    focus: "Build a performance-driven content engine around transformation proof, habit systems, and brand-safe routines.",
    tone: "Motivating, credible, high energy",
    growthInsights: [
      {
        label: "Momentum lever",
        value: "Weekly challenge formats outperform standalone workout clips for comments and shares."
      },
      {
        label: "Audience unlock",
        value: "Your strongest conversion opportunity is recovery gear, supplements, and wearable tech."
      },
      {
        label: "Monetization angle",
        value: "Recurring challenge series creates dependable sponsor placements every Friday."
      }
    ],
    weeklyPlan: [
      { day: "Monday", title: "Strength benchmark video", channel: "TikTok" },
      { day: "Tuesday", title: "Recovery stack breakdown", channel: "Instagram Reel" },
      { day: "Wednesday", title: "Meal prep carousel", channel: "Instagram" },
      { day: "Thursday", title: "Q&A on training plateau", channel: "Stories" },
      { day: "Friday", title: "7-day challenge kickoff", channel: "TikTok + Shorts" }
    ],
    contentIdeas: [
      {
        title: "What changed my first 30 minutes at the gym",
        summary: "Fast hook around routine upgrades that viewers can copy instantly.",
        impact: "High watch-through"
      },
      {
        title: "Recovery routine under 10 minutes",
        summary: "Sponsor-friendly flow with foam roller, drink mix, and mobility app placements.",
        impact: "Great mid-funnel conversion"
      },
      {
        title: "From busy founder to consistent athlete",
        summary: "A lifestyle-meets-fitness angle that broadens audience relevance.",
        impact: "Cross-niche reach"
      }
    ],
    suggestedDeals: [
      {
        brand: "Volt Nutrition",
        fit: "95% fit",
        angle: "Performance challenge with recovery bundle"
      },
      {
        brand: "Stride Labs",
        fit: "88% fit",
        angle: "Wearable review with weekly training series"
      },
      {
        brand: "CoreForm",
        fit: "84% fit",
        angle: "Home gym essentials comparison"
      }
    ]
  },
  Tech: {
    focus: "Position your profile as the go-to source for practical AI workflows and creator productivity systems.",
    tone: "Sharp, useful, founder-friendly",
    growthInsights: [
      {
        label: "High-retention format",
        value: "Screen-recorded workflow teardowns outperform talking-head explainers by 26%."
      },
      {
        label: "Audience unlock",
        value: "Your followers lean toward creators, founders, and operators looking for automation leverage."
      },
      {
        label: "Monetization angle",
        value: "Tool-stack partnerships work best when paired with clear before/after outcomes."
      }
    ],
    weeklyPlan: [
      { day: "Monday", title: "AI workflow teardown", channel: "LinkedIn + X thread" },
      { day: "Tuesday", title: "Creator stack carousel", channel: "Instagram" },
      { day: "Wednesday", title: "Tool comparison video", channel: "YouTube Shorts" },
      { day: "Thursday", title: "Live audit clip", channel: "TikTok" },
      { day: "Friday", title: "Sponsored creator OS stack demo", channel: "Cross-post" }
    ],
    contentIdeas: [
      {
        title: "How I replaced 4 tools with one workflow",
        summary: "A problem-solution format that sets up SaaS sponsorship naturally.",
        impact: "High click intent"
      },
      {
        title: "3 prompts I use every single day",
        summary: "Creator-focused educational content with easy shareability.",
        impact: "Follower growth"
      },
      {
        title: "Before and after: chaotic launch week",
        summary: "Narrative case study showing operational lift from better systems.",
        impact: "Strong conversion story"
      }
    ],
    suggestedDeals: [
      {
        brand: "StackPilot",
        fit: "96% fit",
        angle: "Workflow automation campaign for creators and solopreneurs"
      },
      {
        brand: "EditLoop",
        fit: "90% fit",
        angle: "Content repurposing tool activation"
      },
      {
        brand: "Pulse CRM",
        fit: "85% fit",
        angle: "Audience ops for creator-led businesses"
      }
    ]
  },
  Food: {
    focus: "Turn recipe content into repeatable branded formats built around convenience, taste, and trust.",
    tone: "Warm, fast-paced, helpful",
    growthInsights: [
      {
        label: "Momentum lever",
        value: "Recipe hooks with price anchors increase saves and repeat shares."
      },
      {
        label: "Audience unlock",
        value: "Busy professionals and young families respond best to 20-minute meal formats."
      },
      {
        label: "Monetization angle",
        value: "Kitchenware, meal kits, and grocery brands fit naturally into your existing content rhythm."
      }
    ],
    weeklyPlan: [
      { day: "Monday", title: "5-ingredient lunch recipe", channel: "Instagram Reels" },
      { day: "Tuesday", title: "Pantry staples carousel", channel: "Instagram" },
      { day: "Wednesday", title: "Weeknight dinner prep", channel: "TikTok" },
      { day: "Thursday", title: "Ask-me-anything story set", channel: "Stories" },
      { day: "Friday", title: "Sponsored kitchen tool recipe", channel: "TikTok + Reel" }
    ],
    contentIdeas: [
      {
        title: "$12 dinner for two",
        summary: "Budget-first recipe that earns shares and sponsor interest.",
        impact: "High save rate"
      },
      {
        title: "The freezer meal rescue pack",
        summary: "Batch-prep format perfect for appliance or meal-kit partners.",
        impact: "Strong conversion path"
      },
      {
        title: "What I'd cook if I had 15 minutes",
        summary: "Fast hook, low-friction recipe, strong repeat series potential.",
        impact: "Retention builder"
      }
    ],
    suggestedDeals: [
      {
        brand: "Pantryly",
        fit: "92% fit",
        angle: "Recipe-led grocery brand integration"
      },
      {
        brand: "CopperPan",
        fit: "88% fit",
        angle: "Kitchenware story series"
      },
      {
        brand: "FreshFork",
        fit: "81% fit",
        angle: "Meal-prep convenience campaign"
      }
    ]
  },
  Lifestyle: {
    focus: "Blend taste, routines, and aspirational habits into a polished lifestyle engine that brands can plug into.",
    tone: "Elevated, personal, premium",
    growthInsights: [
      {
        label: "High-retention format",
        value: "Morning routine and reset content holds attention best across both TikTok and Reels."
      },
      {
        label: "Audience unlock",
        value: "Your audience over-indexes on wellness, home upgrades, and premium everyday products."
      },
      {
        label: "Monetization angle",
        value: "Brands love your multi-category flexibility when the content still feels like a cohesive aesthetic."
      }
    ],
    weeklyPlan: [
      { day: "Monday", title: "Weekly reset vlog", channel: "TikTok" },
      { day: "Tuesday", title: "Desk and home essentials carousel", channel: "Instagram" },
      { day: "Wednesday", title: "Wellness routine reel", channel: "Instagram Reels" },
      { day: "Thursday", title: "Story poll: audience preferences", channel: "Stories" },
      { day: "Friday", title: "Sponsored lifestyle ritual post", channel: "Cross-post" }
    ],
    contentIdeas: [
      {
        title: "Sunday reset in 6 clips",
        summary: "A visual series built for saves and soft-sell sponsor inclusion.",
        impact: "Aesthetic shareability"
      },
      {
        title: "My elevated desk setup under budget",
        summary: "Product-rich format that still feels editorial.",
        impact: "Affiliate-friendly"
      },
      {
        title: "The tiny routine that changed my week",
        summary: "Personal storytelling with strong sponsor insertion points.",
        impact: "Audience loyalty"
      }
    ],
    suggestedDeals: [
      {
        brand: "Still House",
        fit: "91% fit",
        angle: "Home ambiance + ritual storytelling"
      },
      {
        brand: "Bloom Note",
        fit: "87% fit",
        angle: "Wellness journaling campaign"
      },
      {
        brand: "Calm Cup",
        fit: "83% fit",
        angle: "Daily ritual product integration"
      }
    ]
  }
};

export const creatorRoster = [
  {
    id: "c1",
    name: "Ava Lane",
    niche: "Beauty",
    followers: "148K",
    fit: "96%",
    vibe: "Tutorial authority",
    audience: "Gen Z skincare enthusiasts",
    engagementRate: 8.6,
    conversionScore: 84,
    avgViews: 182000,
    interests: ["skincare", "beauty routines", "product reviews"],
    bestFormats: ["Reels", "Stories", "TikTok"],
    preferredAudience: "Gen Z shoppers"
  },
  {
    id: "c2",
    name: "Noah Park",
    niche: "Fitness",
    followers: "220K",
    fit: "92%",
    vibe: "High-energy challenger",
    audience: "Active professionals",
    engagementRate: 7.2,
    conversionScore: 79,
    avgViews: 244000,
    interests: ["training", "supplements", "wearables"],
    bestFormats: ["TikTok", "YouTube Shorts", "Reels"],
    preferredAudience: "Wellness-focused women"
  },
  {
    id: "c3",
    name: "Mila Ortiz",
    niche: "Lifestyle",
    followers: "89K",
    fit: "90%",
    vibe: "Premium routine storyteller",
    audience: "Millennial women in metro cities",
    engagementRate: 6.8,
    conversionScore: 74,
    avgViews: 97000,
    interests: ["wellness", "home", "daily rituals"],
    bestFormats: ["Reels", "Stories", "Carousel"],
    preferredAudience: "Wellness-focused women"
  },
  {
    id: "c4",
    name: "Lena Brooks",
    niche: "Food",
    followers: "176K",
    fit: "91%",
    vibe: "Fast family meal expert",
    audience: "Young families and busy professionals",
    engagementRate: 7.9,
    conversionScore: 82,
    avgViews: 208000,
    interests: ["quick meals", "family recipes", "kitchen tools"],
    bestFormats: ["Reels", "TikTok", "Pinterest"],
    preferredAudience: "Young families"
  },
  {
    id: "c5",
    name: "Kai Mercer",
    niche: "Tech",
    followers: "132K",
    fit: "94%",
    vibe: "Workflow explainer",
    audience: "Creators and startup operators",
    engagementRate: 5.9,
    conversionScore: 88,
    avgViews: 154000,
    interests: ["AI tools", "productivity", "automation"],
    bestFormats: ["LinkedIn", "X", "YouTube Shorts"],
    preferredAudience: "Founders and freelancers"
  }
];

export const brandCampaignOptions = {
  goals: ["Awareness", "Conversions", "Product launch", "UGC library"],
  audiences: ["Gen Z shoppers", "Founders and freelancers", "Young families", "Wellness-focused women"]
};

export const campaignFlowSteps = [
  "Define",
  "Design",
  "Discover",
  "Test",
  "Analytics"
];

export const copilotPrompts = [
  "How do I grow faster?",
  "Which creators should I pick?",
  "Optimize this campaign"
];

export const workspaceSnapshot = {
  campaignName: "GlowDrop Summer Creator Sprint",
  overview: "A 14-day creator campaign to drive awareness, trial, and creator-led social proof for a new hydration serum.",
  status: "Active",
  phase: "Launch week",
  owner: "GlowDrop x Creator OS",
  launchWindow: "May 6 - May 20",
  creators: [
    {
      name: "Ava Lane",
      handle: "@avalane",
      deliverables: ["2 TikToks", "1 Reel", "3 Story frames"],
      status: "Active",
      due: "Today",
      assetState: "Awaiting final caption approval"
    },
    {
      name: "Mila Ortiz",
      handle: "@milaortiz",
      deliverables: ["1 Reset vlog", "1 Story poll"],
      status: "Pending",
      due: "Tomorrow",
      assetState: "UGC draft in review"
    },
    {
      name: "Kai Mercer",
      handle: "@kaimercer",
      deliverables: ["1 workflow reel", "1 launch recap short"],
      status: "Completed",
      due: "Delivered",
      assetState: "Approved for paid usage"
    },
    {
      name: "Lena Brooks",
      handle: "@lenabrooks",
      deliverables: ["1 recipe reel", "2 story frames"],
      status: "Active",
      due: "This week",
      assetState: "Editing final cut"
    }
  ],
  analytics: [
    { label: "Views", value: "1.8M", change: "+18%", hint: "vs projected reach" },
    { label: "Engagement", value: "7.2%", change: "+1.4 pts", hint: "above beauty benchmark" },
    { label: "Conversions", value: "3,480", change: "+22%", hint: "tracked through creator links" }
  ],
  health: {
    headline: "Execution pacing is ahead of plan",
    summary:
      "Three creator assets are live, approvals are moving quickly, and paid amplification has not needed intervention yet.",
    metrics: [
      { label: "Creators live", value: "4" },
      { label: "Best channel", value: "TikTok" },
      { label: "Approvals", value: "78%" }
    ]
  },
  milestones: [
    { label: "Brief approved", state: "Done" },
    { label: "Creator kits shipped", state: "Done" },
    { label: "Paid whitelisting", state: "In progress" },
    { label: "Wrap report", state: "Upcoming" }
  ],
  channelPerformance: [
    {
      channel: "TikTok",
      views: "880K",
      engagement: "8.3%",
      conversions: "1,920",
      share: 92
    },
    {
      channel: "Instagram Reels",
      views: "610K",
      engagement: "6.8%",
      conversions: "1,140",
      share: 74
    },
    {
      channel: "Stories",
      views: "310K",
      engagement: "4.9%",
      conversions: "420",
      share: 44
    }
  ],
  funnel: [
    { stage: "Reached", value: "1.8M", width: 100 },
    { stage: "Engaged", value: "129K", width: 72 },
    { stage: "Clicked", value: "18.4K", width: 46 },
    { stage: "Converted", value: "3,480", width: 24 }
  ],
  creatorPerformance: [
    {
      name: "Ava Lane",
      status: "Top performer",
      content: "Serum comparison reel",
      views: "640K",
      engagement: "9.1%",
      conversions: "1,420",
      progress: 96
    },
    {
      name: "Kai Mercer",
      status: "Reliable closer",
      content: "Launch recap short",
      views: "410K",
      engagement: "6.4%",
      conversions: "1,010",
      progress: 82
    },
    {
      name: "Mila Ortiz",
      status: "Ramping",
      content: "Reset vlog",
      views: "220K",
      engagement: "7.7%",
      conversions: "590",
      progress: 61
    }
  ],
  activity: [
    {
      title: "Ava reel approved for paid usage",
      owner: "Brand Ops",
      time: "12 min ago"
    },
    {
      title: "Kai delivered final launch recap cut",
      owner: "Creator",
      time: "43 min ago"
    },
    {
      title: "Lena requested revised CTA language",
      owner: "Strategy",
      time: "1 hr ago"
    }
  ],
  board: {
    Pending: [
      {
        title: "Approve Mila story script",
        owner: "Brand team",
        due: "Today"
      },
      {
        title: "Send product seeding pack",
        owner: "Ops",
        due: "Tomorrow"
      }
    ],
    Active: [
      {
        title: "Ava serum comparison reel",
        owner: "Ava Lane",
        due: "In progress"
      },
      {
        title: "Paid usage rights addendum",
        owner: "Legal",
        due: "This week"
      },
      {
        title: "Lena recipe edit round two",
        owner: "Lena Brooks",
        due: "Tonight"
      }
    ],
    Completed: [
      {
        title: "Campaign brief approved",
        owner: "Strategy",
        due: "Done"
      },
      {
        title: "Creator shortlist confirmed",
        owner: "AI Match",
        due: "Done"
      }
    ]
  }
};
