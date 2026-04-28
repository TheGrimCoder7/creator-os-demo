export const creatorFormOptions = {
  niches: ["Beauty", "Fitness", "Tech", "Food", "Lifestyle"],
  goals: ["Grow audience", "Get brand deals", "Sell a product", "Boost engagement"],
  cities: ["Indore", "Jaipur", "Lucknow", "Pune", "Ahmedabad", "Bhopal"],
  languages: ["English", "Hinglish", "Hindi", "English + Hindi"],
  sources: ["Upload screenshot", "Use sample data", "Use demo profile"]
};

export const brandCampaignOptions = {
  goals: ["Awareness", "Conversions", "Product launch", "UGC library"],
  categories: ["Beauty", "Fitness", "SaaS", "Food", "Lifestyle"],
  audiences: ["Gen Z shoppers", "Founders and freelancers", "Young families", "Wellness-focused women"],
  geographies: ["India - Metro", "India - Tier 2", "India - Tier 3", "Global English"],
  outcomes: ["Sales", "App installs", "Content reach", "UGC assets"]
};

export const campaignFlowSteps = ["Define", "Design", "Discover", "Test", "Analytics"];

export const copilotPrompts = [
  "What should I post today?",
  "How do I grow faster?",
  "Which brand is best for me?",
  "How do I get better deals?",
  "What campaign should I run?"
];

export const instagramInputOptions = [
  {
    id: "upload",
    label: "Upload screenshot",
    hint: "Use your Instagram Insights screenshot"
  },
  {
    id: "manual",
    label: "Enter details",
    hint: "Add niche, followers, location, engagement"
  },
  {
    id: "demo",
    label: "Use demo profile",
    hint: "Fastest path for the full demo"
  }
];

export const gamificationLevels = [
  { level: 1, label: "Beginner", minXp: 0 },
  { level: 2, label: "Growing Creator", minXp: 180 },
  { level: 3, label: "Brand Ready", minXp: 360 },
  { level: 4, label: "Pro Creator", minXp: 560 }
];

export const creatorStrategyTemplates = {
  Beauty: {
    tone: "clean, friendly, trust-building",
    weeklyPlan: [
      { day: "Mon", title: "Before vs after reel", channel: "Reels" },
      { day: "Wed", title: "Budget product review", channel: "Reels" },
      { day: "Fri", title: "Night routine with CTA", channel: "Stories + Reel" }
    ],
    contentIdeas: [
      { title: "2 serums under Rs 999", summary: "Fast comparison", impact: "High saves" },
      { title: "My 10 PM skin reset", summary: "Routine-led content", impact: "High watch time" },
      { title: "1 week product test", summary: "Proof-first storytelling", impact: "High trust" }
    ]
  },
  Fitness: {
    tone: "energetic, motivating, practical",
    weeklyPlan: [
      { day: "Mon", title: "Quick challenge video", channel: "Reels" },
      { day: "Wed", title: "Supplement review", channel: "Stories" },
      { day: "Sat", title: "Transformation lesson", channel: "Reels + Shorts" }
    ],
    contentIdeas: [
      { title: "7-day fat loss habit", summary: "Easy series format", impact: "High repeat views" },
      { title: "Morning workout in 20 min", summary: "Low-friction hook", impact: "High shares" },
      { title: "Protein review under budget", summary: "Strong purchase intent", impact: "Better conversions" }
    ]
  },
  Tech: {
    tone: "smart, simple, outcome-driven",
    weeklyPlan: [
      { day: "Tue", title: "AI workflow breakdown", channel: "LinkedIn + Reel" },
      { day: "Thu", title: "Tool comparison", channel: "Shorts" },
      { day: "Fri", title: "1 prompt that saves time", channel: "Reels" }
    ],
    contentIdeas: [
      { title: "3 AI tools for creators", summary: "Utility-led list", impact: "High clicks" },
      { title: "This workflow saves 2 hours", summary: "Outcome-led demo", impact: "High retention" },
      { title: "Before and after launch week", summary: "Story-driven proof", impact: "Better trust" }
    ]
  },
  Food: {
    tone: "warm, useful, quick",
    weeklyPlan: [
      { day: "Mon", title: "Rs 150 meal reel", channel: "Reels" },
      { day: "Thu", title: "Kitchen tool review", channel: "Stories" },
      { day: "Sun", title: "Family meal prep", channel: "Reels" }
    ],
    contentIdeas: [
      { title: "15-minute dinner", summary: "Strong for busy audiences", impact: "High saves" },
      { title: "3 tiffin hacks", summary: "Helpful snackable content", impact: "High shares" },
      { title: "Best non-stick pan test", summary: "Product-first content", impact: "High buying intent" }
    ]
  },
  Lifestyle: {
    tone: "calm, premium, relatable",
    weeklyPlan: [
      { day: "Sun", title: "Weekly reset reel", channel: "Reels" },
      { day: "Tue", title: "Desk or room setup", channel: "Carousel" },
      { day: "Fri", title: "Routine with brand slot", channel: "Stories + Reel" }
    ],
    contentIdeas: [
      { title: "Sunday reset in 5 clips", summary: "Easy repeat format", impact: "High saves" },
      { title: "My small room upgrade", summary: "Lifestyle utility", impact: "High shares" },
      { title: "What I actually use daily", summary: "Soft-sell product story", impact: "Better brand trust" }
    ]
  }
};

export const creatorRoster = [
  {
    id: "c1",
    name: "Ava Lane",
    handle: "@avalane",
    niche: "Beauty",
    city: "Indore",
    language: "English + Hindi",
    followers: "148K",
    vibe: "Tutorial authority",
    audience: "Gen Z skincare lovers",
    engagementRate: 8.6,
    conversionScore: 84,
    purchaseIntent: 88,
    audienceQuality: 91,
    avgViews: 182000,
    interests: ["skincare", "beauty routines", "product reviews"],
    bestFormats: ["Reels", "Stories", "TikTok"],
    preferredAudience: "Gen Z shoppers",
    contentStyle: "proof-first"
  },
  {
    id: "c2",
    name: "Noah Park",
    handle: "@noahparkfit",
    niche: "Fitness",
    city: "Pune",
    language: "English",
    followers: "220K",
    vibe: "High-energy challenger",
    audience: "Active professionals",
    engagementRate: 7.2,
    conversionScore: 79,
    purchaseIntent: 76,
    audienceQuality: 83,
    avgViews: 244000,
    interests: ["training", "supplements", "wearables"],
    bestFormats: ["TikTok", "YouTube Shorts", "Reels"],
    preferredAudience: "Wellness-focused women",
    contentStyle: "challenge-led"
  },
  {
    id: "c3",
    name: "Mila Ortiz",
    handle: "@milaeveryday",
    niche: "Lifestyle",
    city: "Jaipur",
    language: "Hinglish",
    followers: "89K",
    vibe: "Premium routine storyteller",
    audience: "Millennial women in tier 2 cities",
    engagementRate: 6.8,
    conversionScore: 74,
    purchaseIntent: 81,
    audienceQuality: 78,
    avgViews: 97000,
    interests: ["wellness", "home", "daily rituals"],
    bestFormats: ["Reels", "Stories", "Carousel"],
    preferredAudience: "Wellness-focused women",
    contentStyle: "routine-led"
  },
  {
    id: "c4",
    name: "Lena Brooks",
    handle: "@lenacooks",
    niche: "Food",
    city: "Lucknow",
    language: "Hindi",
    followers: "176K",
    vibe: "Fast family meal expert",
    audience: "Young families and busy professionals",
    engagementRate: 7.9,
    conversionScore: 82,
    purchaseIntent: 86,
    audienceQuality: 87,
    avgViews: 208000,
    interests: ["quick meals", "family recipes", "kitchen tools"],
    bestFormats: ["Reels", "TikTok", "Pinterest"],
    preferredAudience: "Young families",
    contentStyle: "helpful"
  },
  {
    id: "c5",
    name: "Kai Mercer",
    handle: "@kaisystems",
    niche: "Tech",
    city: "Ahmedabad",
    language: "English",
    followers: "132K",
    vibe: "Workflow explainer",
    audience: "Founders and startup operators",
    engagementRate: 5.9,
    conversionScore: 88,
    purchaseIntent: 84,
    audienceQuality: 89,
    avgViews: 154000,
    interests: ["AI tools", "productivity", "automation"],
    bestFormats: ["LinkedIn", "X", "YouTube Shorts"],
    preferredAudience: "Founders and freelancers",
    contentStyle: "utility-led"
  }
];

export const demoCreatorProfile = {
  name: "Riya Sharma",
  niche: "Fitness",
  followers: "86000",
  city: "Indore",
  language: "Hinglish",
  goal: "Get brand deals",
  analyticsSource: "demo",
  engagement: "7.4"
};

export const demoCampaignInput = {
  goal: "Product launch",
  budget: "22000",
  category: "Fitness",
  targetAudience: "Wellness-focused women",
  geography: "India - Tier 2",
  desiredOutcome: "Sales"
};

export const landingPreviewCards = [
  {
    title: "Upload insights",
    label: "Creator",
    bullets: ["Instagram screenshot", "AI reads audience", "Next post shown"]
  },
  {
    title: "Get your move",
    label: "AI coach",
    bullets: ["Post at 10 PM", "+28% engagement", "Keep your streak"]
  },
  {
    title: "Unlock deals",
    label: "Earnings",
    bullets: ["92% brand match", "₹15K-₹40K range", "Accept deal fast"]
  }
];

export const tractionStats = [
  { label: "Creators using this", value: "2,300" },
  { label: "Earned through matches", value: "₹8L+" },
  { label: "Time to first plan", value: "60 sec" }
];

export const landingActivityFeed = [
  "Rahul earned ₹5,000",
  "Neha unlocked a 91% brand fit",
  "Aman posted at 10 PM and gained +26% engagement"
];
