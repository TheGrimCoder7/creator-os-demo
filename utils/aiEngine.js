import {
  brandCampaignOptions,
  creatorRoster,
  creatorStrategyTemplates
} from "@/data/mockData";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const nicheBlueprints = {
  Beauty: {
    ageGroup: "18-24",
    interests: ["skincare", "beauty routines", "product reviews"],
    bestContentTypes: ["Tutorial reels", "Routine breakdowns", "Product reviews"],
    optimalPostingTimes: ["Mon 7:30 PM", "Wed 12:00 PM", "Fri 6:30 PM"],
    growthSuggestions: ["Post 3 reels/week", "Focus on product reviews", "Turn FAQs into myth-busting clips"],
    brandCategories: ["Skincare", "Beauty tech", "Supplements"],
    audienceSummary: "Gen Z shoppers looking for practical beauty recommendations."
  },
  Fitness: {
    ageGroup: "24-34",
    interests: ["training plans", "nutrition", "wearables"],
    bestContentTypes: ["Challenge videos", "Workout explainers", "Recovery routines"],
    optimalPostingTimes: ["Tue 6:30 AM", "Thu 7:00 PM", "Sat 10:00 AM"],
    growthSuggestions: ["Post 3 reels/week", "Focus on challenge formats", "Package routines into weekly series"],
    brandCategories: ["Supplements", "Recovery", "Fitness apps"],
    audienceSummary: "Performance-minded followers who respond to proof and routine systems."
  },
  Tech: {
    ageGroup: "25-34",
    interests: ["AI tools", "automation", "creator productivity"],
    bestContentTypes: ["Workflow teardowns", "Tool comparisons", "System explainers"],
    optimalPostingTimes: ["Tue 9:00 AM", "Thu 11:30 AM", "Fri 1:00 PM"],
    growthSuggestions: ["Post 2 workflow demos/week", "Focus on practical automation", "Show before-and-after outcomes"],
    brandCategories: ["SaaS", "Editing tools", "Productivity apps"],
    audienceSummary: "Founders, operators, and creators looking for leverage and clear workflows."
  },
  Food: {
    ageGroup: "25-34",
    interests: ["quick recipes", "meal prep", "kitchen tools"],
    bestContentTypes: ["Recipe reels", "Budget meals", "Kitchen product tests"],
    optimalPostingTimes: ["Mon 12:00 PM", "Wed 5:30 PM", "Sun 11:00 AM"],
    growthSuggestions: ["Post 3 recipe reels/week", "Focus on budget-friendly meals", "Lead with time-saving hooks"],
    brandCategories: ["Meal kits", "Kitchenware", "CPG food brands"],
    audienceSummary: "Busy professionals and families who value convenience, taste, and trust."
  },
  Lifestyle: {
    ageGroup: "24-34",
    interests: ["wellness", "home upgrades", "daily rituals"],
    bestContentTypes: ["Routine reels", "Reset vlogs", "Aesthetic product integrations"],
    optimalPostingTimes: ["Sun 9:00 AM", "Tue 7:00 PM", "Thu 8:00 PM"],
    growthSuggestions: ["Post 3 lifestyle reels/week", "Focus on routines", "Bundle products into ritual-based content"],
    brandCategories: ["Wellness", "Home", "Everyday premium goods"],
    audienceSummary: "Lifestyle audiences that respond to aspiration, routine, and tasteful product placement."
  }
};

const audienceBlueprints = {
  "Gen Z shoppers": {
    preferredNiches: ["Beauty", "Lifestyle"],
    channels: ["TikTok", "Instagram Reels", "Stories"],
    tone: "fast, proof-led, and creator-native",
    discoveryAngle: "Prioritize creators who convert attention into saves and product clicks."
  },
  "Founders and freelancers": {
    preferredNiches: ["Tech", "Lifestyle"],
    channels: ["LinkedIn", "X", "YouTube Shorts"],
    tone: "practical, sharp, and outcome-driven",
    discoveryAngle: "Look for trust-heavy educators with strong workflow credibility."
  },
  "Young families": {
    preferredNiches: ["Food", "Lifestyle"],
    channels: ["Instagram Reels", "TikTok", "Pinterest"],
    tone: "helpful, efficient, and trustworthy",
    discoveryAngle: "Favor creators who make convenience feel realistic and repeatable."
  },
  "Wellness-focused women": {
    preferredNiches: ["Lifestyle", "Fitness", "Beauty"],
    channels: ["Instagram Reels", "Stories", "TikTok"],
    tone: "aspirational, clear, and routine-oriented",
    discoveryAngle: "Favor creators who blend wellness credibility with aesthetic storytelling."
  }
};

const goalBlueprints = {
  "Grow audience": {
    contentFocus: "shareable education",
    purchaseIntentLift: 3,
    growthLift: 8
  },
  "Land brand deals": {
    contentFocus: "sponsor-ready storytelling",
    purchaseIntentLift: 8,
    growthLift: 4
  },
  "Launch a product": {
    contentFocus: "proof and trust-building",
    purchaseIntentLift: 10,
    growthLift: 3
  },
  "Boost engagement": {
    contentFocus: "community-first formats",
    purchaseIntentLift: 4,
    growthLift: 9
  },
  Awareness: {
    contentFocus: "broad-reach narratives",
    ctrBase: 1.5
  },
  Conversions: {
    contentFocus: "testimonial-style scripts",
    ctrBase: 2.7
  },
  "Product launch": {
    contentFocus: "urgency and product proof",
    ctrBase: 2.1
  },
  "UGC library": {
    contentFocus: "clean asset capture",
    ctrBase: 1.2
  }
};

const brandCatalog = {
  Beauty: ["Everdew Skincare", "Halo Beauty Lab", "Luma Mirror", "ClearGlow"],
  Fitness: ["Volt Nutrition", "Stride Labs", "CoreForm", "FlexFuel"],
  Tech: ["StackPilot", "EditLoop", "Pulse CRM", "CloudSprint"],
  Food: ["Pantryly", "CopperPan", "FreshFork", "Weeknight Box"],
  Lifestyle: ["Still House", "Bloom Note", "Calm Cup", "Onda Home"]
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);

const formatCompactNumber = (value) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }

  if (value >= 1000) {
    return `${Math.round(value / 100) / 10}K`;
  }

  return String(Math.round(value));
};

const parseFollowers = (value) => {
  if (typeof value === "number") {
    return value;
  }

  const text = String(value || "").trim().toUpperCase();

  if (text.endsWith("M")) {
    return Math.round(parseFloat(text) * 1000000);
  }

  if (text.endsWith("K")) {
    return Math.round(parseFloat(text) * 1000);
  }

  return Number(text.replace(/,/g, "")) || 0;
};

const getFollowerBand = (followers) => {
  if (followers >= 500000) {
    return {
      label: "Large-scale reach with room for multi-channel sponsorship packages.",
      lift: 12
    };
  }

  if (followers >= 100000) {
    return {
      label: "Strong mid-market creator profile with enough trust to support conversion campaigns.",
      lift: 7
    };
  }

  return {
    label: "Emerging creator profile with strong niche upside and room for rapid positioning gains.",
    lift: 3
  };
};

const getCampaignAudience = (targetAudience) =>
  audienceBlueprints[targetAudience] || audienceBlueprints[brandCampaignOptions.audiences[0]];

const getEstimatedCost = (creator, campaignGoal) => {
  const baseFollowers = parseFollowers(creator.followers);
  const multiplier = campaignGoal === "UGC library" ? 0.008 : campaignGoal === "Conversions" ? 0.012 : 0.01;
  return Math.max(2500, Math.round(baseFollowers * multiplier));
};

const buildDynamicCreatorCard = (profile, insights) => {
  const followers = parseFollowers(profile.followers);
  const engagementRate = clamp(5.8 + followers / 150000 - followers / 450000, 4.9, 9.1);
  const avgViews = Math.round(followers * 1.25);

  return {
    id: "current-creator",
    name: "Current Creator",
    handle: "@currentcreator",
    niche: profile.niche,
    followers: formatCompactNumber(followers),
    fit: `${clamp(insights.audienceInsights.purchaseIntentScore + 6, 82, 98)}%`,
    vibe: insights.summary,
    audience: insights.audienceInsights.primaryAudience,
    engagementRate: Number(engagementRate.toFixed(1)),
    conversionScore: clamp(insights.contentPerformance.conversionScore, 68, 94),
    avgViews,
    interests: insights.audienceInsights.interests,
    bestFormats: insights.contentPerformance.bestPerformingContentTypes,
    preferredAudience: insights.matchSignals.bestAudience
  };
};

const buildCreatorReasons = (creator, input, creatorSession) => {
  const reasons = [];
  const audience = getCampaignAudience(input.targetAudience);

  if (audience.preferredNiches.includes(creator.niche)) {
    reasons.push(`${creator.niche} niche aligns with the campaign audience.`);
  }

  if (creator.preferredAudience === input.targetAudience) {
    reasons.push("This creator already performs with this target audience.");
  }

  if (creator.bestFormats.some((format) => audience.channels.includes(format))) {
    reasons.push("Their strongest formats map directly to the recommended channel mix.");
  }

  if (creator.conversionScore >= 80) {
    reasons.push("High conversion score makes them strong for measurable outcomes.");
  }

  if (creatorSession && creator.niche === creatorSession.profile.niche) {
    reasons.push("Matches the saved creator intelligence already generated in Creator OS.");
  }

  return reasons.slice(0, 3);
};

const scoreCreator = (creator, input, creatorSession) => {
  const audience = getCampaignAudience(input.targetAudience);
  const estimatedCost = getEstimatedCost(creator, input.goal);
  const budget = Number(input.budget || 0);
  let score = 58;

  if (audience.preferredNiches.includes(creator.niche)) {
    score += 15;
  }

  if (creator.preferredAudience === input.targetAudience) {
    score += 12;
  }

  score += creator.engagementRate * 1.8;
  score += (creator.conversionScore - 65) * 0.35;

  if (budget >= estimatedCost) {
    score += 7;
  } else if (budget >= estimatedCost * 0.8) {
    score += 3;
  } else {
    score -= 5;
  }

  if (creatorSession && creator.niche === creatorSession.profile.niche) {
    score += 10;
  }

  if (creator.id === "current-creator") {
    score += 8;
  }

  return clamp(Math.round(score), 74, 98);
};

export async function generateCreatorInsights(profile) {
  await sleep(550);

  const blueprint = nicheBlueprints[profile.niche] || nicheBlueprints.Tech;
  const followers = parseFollowers(profile.followers);
  const followerBand = getFollowerBand(followers);
  const goal = goalBlueprints[profile.goal] || goalBlueprints["Land brand deals"];
  const purchaseIntentScore = clamp(
    62 + followerBand.lift + goal.purchaseIntentLift + blueprint.brandCategories.length,
    60,
    95
  );
  const avgEngagementRate = clamp(
    8.4 - followers / 180000 + goal.growthLift * 0.08,
    4.8,
    9.2
  );
  const conversionScore = clamp(Math.round(purchaseIntentScore * 0.92), 58, 93);

  return {
    headline: `${profile.niche} creator intelligence`,
    summary: `${profile.niche} audiences respond best to ${goal.contentFocus}.`,
    tone: creatorStrategyTemplates[profile.niche]?.tone || "Useful and consistent",
    reachBand: followerBand.label,
    audienceInsights: {
      ageGroup: blueprint.ageGroup,
      interests: blueprint.interests,
      purchaseIntentScore,
      primaryAudience: blueprint.audienceSummary
    },
    contentPerformance: {
      bestPerformingContentTypes: blueprint.bestContentTypes,
      optimalPostingTimes: blueprint.optimalPostingTimes,
      avgEngagementRate: `${avgEngagementRate.toFixed(1)}%`,
      conversionScore
    },
    growthSuggestions: blueprint.growthSuggestions,
    growthInsights: [
      {
        label: "Growth lever",
        value: `Double down on ${goal.contentFocus} to make the profile feel more sponsor-ready.`
      },
      {
        label: "Audience behavior",
        value: blueprint.audienceSummary
      },
      {
        label: "Monetization signal",
        value: `Purchase intent is trending at ${purchaseIntentScore}/100, which is strong enough for brand-fit pitches.`
      }
    ],
    matchSignals: {
      bestAudience: brandCampaignOptions.audiences.find((item) =>
        getCampaignAudience(item).preferredNiches.includes(profile.niche)
      ),
      bestBrandCategories: blueprint.brandCategories
    }
  };
}

export async function generateContentPlan(profile) {
  await sleep(600);

  const template = creatorStrategyTemplates[profile.niche] || creatorStrategyTemplates.Tech;
  const blueprint = nicheBlueprints[profile.niche] || nicheBlueprints.Tech;
  const goal = goalBlueprints[profile.goal] || goalBlueprints["Land brand deals"];
  const followers = parseFollowers(profile.followers);
  const readiness = clamp(68 + followers / 18000, 70, 97);

  return {
    narrativeAngle: `${goal.contentFocus} anchored in ${profile.niche.toLowerCase()} credibility.`,
    campaignReadiness: readiness,
    contentPillars: blueprint.bestContentTypes,
    weeklyPlan: template.weeklyPlan.map((item, index) => ({
      ...item,
      hook: blueprint.bestContentTypes[index % blueprint.bestContentTypes.length]
    })),
    contentIdeas: template.contentIdeas.map((idea, index) => ({
      ...idea,
      angle: blueprint.brandCategories[index % blueprint.brandCategories.length]
    })),
    suggestedBrandDeals: template.suggestedDeals.map((deal, index) => ({
      ...deal,
      fit: `${clamp(readiness - index * 4, 78, 96)}% fit`
    })),
    growthSuggestions: blueprint.growthSuggestions
  };
}

export async function matchCreatorsToCampaign(campaign, options = {}) {
  await sleep(500);

  const creatorSession = options.creatorSession || null;
  const discoveryFilters = options.discoveryFilters || {};
  const pool = [...creatorRoster];

  if (creatorSession?.insights) {
    pool.unshift(buildDynamicCreatorCard(creatorSession.profile, creatorSession.insights));
  }

  const filteredPool = pool.filter((creator) => {
    const nicheMatch =
      !discoveryFilters.niche || discoveryFilters.niche === "All" || creator.niche === discoveryFilters.niche;
    const engagementMatch =
      !discoveryFilters.minEngagement || creator.engagementRate >= Number(discoveryFilters.minEngagement);
    const conversionMatch =
      !discoveryFilters.minConversion || creator.conversionScore >= Number(discoveryFilters.minConversion);

    return nicheMatch && engagementMatch && conversionMatch;
  });

  const sourcePool = filteredPool.length ? filteredPool : pool;

  return sourcePool
    .map((creator) => {
      const fitScore = scoreCreator(creator, campaign, creatorSession);
      const estimatedCost = getEstimatedCost(creator, campaign.goal);
      const matchReasons = buildCreatorReasons(creator, campaign, creatorSession);

      return {
        ...creator,
        fitScore,
        fit: `${fitScore}%`,
        estimatedCost: formatCurrency(estimatedCost),
        estimatedViews: formatCompactNumber(Math.round((creator.avgViews || 100000) * 1.15)),
        matchReasons,
        suggestedRole:
          campaign.goal === "Conversions"
            ? "Conversion closer"
            : campaign.goal === "UGC library"
              ? "Asset creator"
              : "Awareness anchor"
      };
    })
    .sort((left, right) => right.fitScore - left.fitScore);
}

export async function generateCampaignStrategy(input, options = {}) {
  await sleep(650);

  const creatorSession = options.creatorSession || null;
  const audience = getCampaignAudience(input.targetAudience);
  const matchedCreators =
    options.matchedCreators || (await matchCreatorsToCampaign(input, { creatorSession, discoveryFilters: options.discoveryFilters }));
  const topCreators = matchedCreators.slice(0, 4);
  const budget = Number(input.budget || 0);
  const goal = goalBlueprints[input.goal] || goalBlueprints["Product launch"];
  const contextSignal = creatorSession
    ? `Using saved ${creatorSession.profile.niche.toLowerCase()} creator intelligence to bias campaign matching.`
    : "Using platform-wide creator intelligence to build the campaign.";

  return {
    headline: `${input.goal} campaign for ${input.targetAudience}`,
    budgetLabel: formatCurrency(budget || 12000),
    recommendedCreatorCount: topCreators.length,
    strategy: `${input.goal} campaign aimed at ${input.targetAudience.toLowerCase()} with a ${audience.tone} creative approach.`,
    creativeDirection: `Lead with ${goal.contentFocus} and build content that feels native to ${audience.channels.join(", ")}.`,
    platformMix: audience.channels,
    successMetric:
      input.goal === "Conversions"
        ? "Primary KPI: conversion rate, creator code checkouts, and CTR."
        : input.goal === "Awareness"
          ? "Primary KPI: reach, view-through rate, and branded search lift."
          : input.goal === "UGC library"
            ? "Primary KPI: approved assets generated for paid and organic reuse."
            : "Primary KPI: launch-week traffic, saves, and creator-led product proof.",
    audiencePulse: `${input.targetAudience} responds best when the first few seconds create proof, relevance, and creator trust.`,
    contextSignal,
    flow: [
      {
        step: "Define",
        summary: `Clarify the ${input.goal.toLowerCase()} objective, budget, and audience guardrails.`
      },
      {
        step: "Design",
        summary: `Shape a ${audience.tone} creative system around ${goal.contentFocus}.`
      },
      {
        step: "Discover",
        summary: audience.discoveryAngle
      },
      {
        step: "Test",
        summary: "Run one high-hook variation and one proof-heavy variation before scaling."
      },
      {
        step: "Analytics",
        summary: "Track views, engagement, CTR, conversions, and creator-specific performance."
      }
    ],
    deliverables: [
      "Campaign brief with creator hooks and brand guardrails",
      "2 sponsored short-form posts per selected creator",
      "1 creator-specific concept variation for testing",
      "Weekly reporting pack with AI recommendations"
    ],
    timeline: [
      "Week 1: Strategy alignment and creator shortlist",
      "Week 2: Creative development and approvals",
      "Week 3: Launch, testing, and optimization",
      "Week 4: Reporting, learnings, and next sprint planning"
    ],
    testingPlan: [
      "Test a proof-first opening against a routine-first opening.",
      "Compare TikTok-native hooks versus cross-post optimized edits.",
      "Benchmark creator code CTA placement in the first third versus final frame."
    ],
    forecast: {
      projectedViews: formatCompactNumber(
        topCreators.reduce((sum, creator) => sum + (creator.avgViews || 100000), 0) * 1.15
      ),
      projectedCtr: `${(goal.ctrBase || 1.8).toFixed(1)}%`,
      projectedConversions: formatCompactNumber(Math.max(1200, Math.round(topCreators.length * 820)))
    },
    suggestedCreators: topCreators,
    matchPool: matchedCreators
  };
}

export async function generateAnalytics(campaign, options = {}) {
  await sleep(600);

  const creatorSession = options.creatorSession || null;
  const input = campaign.input || campaign;
  const matchedCreators =
    campaign.matchedCreators || (await matchCreatorsToCampaign(input, { creatorSession }));
  const activeCreators = matchedCreators.slice(0, Math.max(3, Math.min(4, matchedCreators.length)));
  const totalFollowers = activeCreators.reduce((sum, creator) => sum + parseFollowers(creator.followers), 0);
  const baseViewsMultiplier =
    input.goal === "Awareness" ? 5.9 : input.goal === "Conversions" ? 4.8 : input.goal === "UGC library" ? 3.7 : 5.2;
  const totalViews = Math.round(totalFollowers * baseViewsMultiplier);
  const engagementRate = (
    activeCreators.reduce((sum, creator) => sum + creator.engagementRate, 0) / activeCreators.length +
    (input.goal === "Awareness" ? 0.6 : input.goal === "Conversions" ? 0.2 : 0.4)
  ).toFixed(1);
  const ctr = (
    (goalBlueprints[input.goal]?.ctrBase || 1.8) +
    activeCreators.reduce((sum, creator) => sum + creator.conversionScore, 0) / activeCreators.length / 100
  ).toFixed(1);
  const conversions = Math.round((totalViews * Number(ctr)) / 100 * 0.14);
  const currentCreator = creatorSession?.profile?.niche ? `${creatorSession.profile.niche} creator context` : "platform creator pool";
  const campaignName = `${input.goal} ${input.targetAudience.split(" ")[0]} Creator Sprint`;
  const bestChannel =
    input.targetAudience === "Founders and freelancers"
      ? "LinkedIn"
      : input.targetAudience === "Young families"
        ? "Instagram Reels"
        : "TikTok";
  const creatorPerformance = activeCreators.map((creator, index) => {
    const creatorViews = Math.round(totalViews * (0.34 - index * 0.06));
    const creatorConversions = Math.round(conversions * (0.37 - index * 0.07));

    return {
      name: creator.name,
      status: index === 0 ? "Top performer" : index === 1 ? "Reliable closer" : "Ramping",
      content: `${creator.suggestedRole} asset`,
      views: formatCompactNumber(creatorViews),
      engagement: `${(creator.engagementRate + (index === 0 ? 0.7 : 0.1)).toFixed(1)}%`,
      ctr: `${(Number(ctr) + (index === 0 ? 0.4 : 0)).toFixed(1)}%`,
      conversions: formatCompactNumber(Math.max(creatorConversions, 180)),
      progress: clamp(Math.round(creator.fitScore - index * 8), 61, 97)
    };
  });

  const deliverablesChecklist = activeCreators.flatMap((creator, index) => [
    {
      label: `${creator.name} brief approved`,
      owner: "Strategy",
      done: true
    },
    {
      label: `${creator.name} primary asset delivered`,
      owner: creator.name,
      done: index < 2
    },
    {
      label: `${creator.name} reporting recap logged`,
      owner: "Analytics",
      done: index === 0
    }
  ]);

  const timelineView = [
    {
      phase: "Define",
      date: "Week 1",
      summary: "Objectives aligned and creator shortlist approved."
    },
    {
      phase: "Design",
      date: "Week 1-2",
      summary: "Hooks, scripts, and product proof direction finalized."
    },
    {
      phase: "Discover",
      date: "Week 2",
      summary: "Creators confirmed with deliverables and due dates."
    },
    {
      phase: "Test",
      date: "Week 3",
      summary: "Creative variants and paid usage rights activated."
    },
    {
      phase: "Analytics",
      date: "Week 4",
      summary: "CTR, conversions, and creator learnings rolled into the next sprint."
    }
  ];

  const channelPerformance = [
    {
      channel: bestChannel,
      views: formatCompactNumber(Math.round(totalViews * 0.48)),
      engagement: `${(Number(engagementRate) + 0.8).toFixed(1)}%`,
      ctr: `${(Number(ctr) + 0.3).toFixed(1)}%`,
      conversions: formatCompactNumber(Math.round(conversions * 0.53)),
      share: 94
    },
    {
      channel: "Instagram Reels",
      views: formatCompactNumber(Math.round(totalViews * 0.34)),
      engagement: `${engagementRate}%`,
      ctr: `${ctr}%`,
      conversions: formatCompactNumber(Math.round(conversions * 0.31)),
      share: 78
    },
    {
      channel: "Stories",
      views: formatCompactNumber(Math.round(totalViews * 0.18)),
      engagement: `${Math.max(3.9, Number(engagementRate) - 1.5).toFixed(1)}%`,
      ctr: `${Math.max(0.8, Number(ctr) - 0.7).toFixed(1)}%`,
      conversions: formatCompactNumber(Math.round(conversions * 0.16)),
      share: 52
    }
  ];

  return {
    campaignName,
    overview: `${input.goal} workspace built from ${currentCreator} and aimed at ${input.targetAudience.toLowerCase()}.`,
    status: "Active",
    phase: "Launch week",
    owner: "Creator OS AI Brain",
    launchWindow: "Next 14 days",
    analytics: [
      { label: "Views", value: formatCompactNumber(totalViews), change: "+18%", hint: "vs projected reach" },
      { label: "Engagement", value: `${engagementRate}%`, change: "+1.2 pts", hint: "above peer benchmark" },
      { label: "CTR", value: `${ctr}%`, change: "+0.5 pts", hint: "driven by creator code hooks" },
      { label: "Conversions", value: formatCompactNumber(conversions), change: "+22%", hint: "tracked via creator links" }
    ],
    health: {
      headline: "Execution pacing is healthy and analytics are compounding",
      summary:
        "Deliverables are shipping on time, creator performance is diversified across channels, and the campaign is trending above plan.",
      metrics: [
        { label: "Creators live", value: String(activeCreators.length) },
        { label: "Best channel", value: bestChannel },
        { label: "Approvals", value: "81%" }
      ]
    },
    statusTracker: [
      { label: "Strategy", state: "Done" },
      { label: "Creative", state: "Done" },
      { label: "Testing", state: "In progress" },
      { label: "Reporting", state: "Upcoming" }
    ],
    timelineView,
    deliverablesChecklist,
    creators: activeCreators.map((creator, index) => ({
      name: creator.name,
      handle: creator.handle || `@${creator.name.toLowerCase().replace(/\s+/g, "")}`,
      deliverables: [`${index === 0 ? 2 : 1} short-form posts`, "1 story sequence", "Performance recap"],
      status: index === 1 ? "Pending" : index === 2 ? "Completed" : "Active",
      due: index === 0 ? "Today" : index === 1 ? "Tomorrow" : index === 2 ? "Delivered" : "This week",
      assetState: creator.matchReasons[0] || "Content package in motion"
    })),
    activity: [
      {
        title: `${activeCreators[0].name} asset moved into paid usage review`,
        owner: "Brand Ops",
        time: "12 min ago"
      },
      {
        title: `${activeCreators[1]?.name || activeCreators[0].name} submitted a revised cut`,
        owner: "Creator",
        time: "41 min ago"
      },
      {
        title: "AI flagged the highest-converting CTA and recommended reuse",
        owner: "AI Co-pilot",
        time: "1 hr ago"
      }
    ],
    comments: [
      {
        author: "AI Co-pilot",
        message: "Top-performing assets are leaning proof-first. Keep CTA placement early."
      },
      {
        author: "Campaign Manager",
        message: "Green-light the strongest TikTok cut for paid amplification."
      }
    ],
    funnel: [
      { stage: "Reached", value: formatCompactNumber(totalViews), width: 100 },
      { stage: "Engaged", value: formatCompactNumber(Math.round(totalViews * Number(engagementRate) / 100)), width: 74 },
      { stage: "Clicked", value: formatCompactNumber(Math.round(totalViews * Number(ctr) / 100)), width: 42 },
      { stage: "Converted", value: formatCompactNumber(conversions), width: 24 }
    ],
    channelPerformance,
    creatorPerformance,
    board: {
      Pending: deliverablesChecklist
        .filter((item) => !item.done)
        .slice(0, 3)
        .map((item) => ({
          title: item.label,
          owner: item.owner,
          due: "Queued"
        })),
      Active: timelineView.slice(1, 4).map((item) => ({
        title: `${item.phase} sprint`,
        owner: "Creator OS",
        due: item.date
      })),
      Completed: deliverablesChecklist
        .filter((item) => item.done)
        .slice(0, 3)
        .map((item) => ({
          title: item.label,
          owner: item.owner,
          due: "Done"
        }))
    }
  };
}

export async function answerCopilotQuery(query, state = {}) {
  await sleep(450);

  const normalized = String(query || "").toLowerCase();
  const creatorSession = state.creatorSession || null;
  const campaignSession = state.campaignSession || null;
  const workspaceSession = state.workspaceSession || null;

  if ((normalized.includes("grow") || normalized.includes("faster")) && creatorSession) {
    return {
      title: "Growth plan",
      body: `To grow faster, lean into ${creatorSession.insights.contentPerformance.bestPerformingContentTypes[0].toLowerCase()} and ${creatorSession.insights.growthSuggestions[0].toLowerCase()}. Your purchase intent score is ${creatorSession.insights.audienceInsights.purchaseIntentScore}/100, so pairing education with product proof is the strongest next move.`
    };
  }

  if ((normalized.includes("creator") || normalized.includes("pick") || normalized.includes("match")) && campaignSession) {
    const topMatch = campaignSession.matchedCreators?.[0];
    const secondMatch = campaignSession.matchedCreators?.[1];

    return {
      title: "Creator recommendation",
      body: topMatch
        ? `Start with ${topMatch.name} because they bring ${topMatch.matchReasons[0].toLowerCase()} Their estimated cost is ${topMatch.estimatedCost}, and ${secondMatch ? `${secondMatch.name} makes a strong second pick for coverage.` : "they are the clearest fit in the current pool."}`
        : "Generate a campaign first and I will rank the best-fit creators."
    };
  }

  if ((normalized.includes("optimize") || normalized.includes("campaign")) && campaignSession) {
    return {
      title: "Campaign optimization",
      body: `Optimize by doubling down on ${campaignSession.strategy.platformMix[0]} and keeping the creative direction centered on ${campaignSession.strategy.creativeDirection.toLowerCase()} The next high-leverage experiment is ${campaignSession.strategy.testingPlan[0].toLowerCase()}`
    };
  }

  if ((normalized.includes("analytics") || normalized.includes("performance")) && workspaceSession) {
    return {
      title: "Performance readout",
      body: `The workspace is currently trending at ${workspaceSession.analytics[0].value} views, ${workspaceSession.analytics[1].value} engagement, ${workspaceSession.analytics[2].value} CTR, and ${workspaceSession.analytics[3].value} conversions. The best-performing channel is ${workspaceSession.health.metrics[1].value}.`
    };
  }

  return {
    title: "Creator OS overview",
    body: creatorSession || campaignSession
      ? "Creator OS is using your saved creator and campaign context to connect strategy, matching, execution, and reporting in one system. Ask about growth, creator picks, optimization, or analytics for a focused answer."
      : "Start by generating a creator strategy or a campaign brief. Once one exists, I can connect the rest of the system and answer targeted product questions."
  };
}
