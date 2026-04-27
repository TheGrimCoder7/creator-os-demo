import {
  brandCampaignOptions,
  creatorRoster,
  creatorStrategyTemplates,
  gamificationLevels
} from "@/data/mockData";

const DELAY_MS = 420;

const NICHE_SIGNALS = {
  Beauty: {
    audience: "Gen Z shoppers",
    age: "18-24",
    ageShare: 42,
    gender: "81% women",
    buyingPower: "High",
    interests: ["product reviews", "skincare", "budget beauty"],
    activeHours: ["9 PM", "10 PM", "11 AM"],
    topCities: ["Delhi", "Bhopal"],
    contentTypes: ["Reels", "Stories", "Before/after"],
    bestPerformer: "Proof-led product reviews",
    languageStyle: {
      English: "Simple English",
      Hinglish: "Warm Hinglish",
      Hindi: "Easy Hindi",
      "English + Hindi": "Easy bilingual"
    },
    categories: ["Skincare", "Beauty tools", "Makeup"],
    brands: [
      { name: "Minimalist", reason: "strong skincare buying intent" },
      { name: "Nykaa", reason: "beauty review audience overlap" },
      { name: "mCaffeine", reason: "routine-based beauty content fit" },
      { name: "Plum", reason: "high trust product review format" }
    ],
    contentStyle: "proof-first",
    bestTime: "10 PM"
  },
  Fitness: {
    audience: "Wellness-focused women",
    age: "21-30",
    ageShare: 39,
    gender: "68% women",
    buyingPower: "Medium-High",
    interests: ["fat loss", "protein", "home workouts"],
    activeHours: ["7 AM", "8 PM", "10 PM"],
    topCities: ["Pune", "Indore"],
    contentTypes: ["Reels", "Stories", "Short challenges"],
    bestPerformer: "Fast transformation challenges",
    languageStyle: {
      English: "Direct coach tone",
      Hinglish: "Coach-like Hinglish",
      Hindi: "Clear Hindi motivation",
      "English + Hindi": "Short bilingual coaching"
    },
    categories: ["Supplements", "Activewear", "Fitness apps"],
    brands: [
      { name: "MyProtein", reason: "high purchase intent around supplements" },
      { name: "Cult", reason: "strong fitness action audience" },
      { name: "Decathlon", reason: "gear-friendly practical content" },
      { name: "HealthKart", reason: "budget review behavior" }
    ],
    contentStyle: "challenge-led",
    bestTime: "10 PM"
  },
  Tech: {
    audience: "Founders and freelancers",
    age: "24-34",
    ageShare: 37,
    gender: "61% men",
    buyingPower: "High",
    interests: ["AI tools", "productivity", "automation"],
    activeHours: ["9 AM", "1 PM", "8 PM"],
    topCities: ["Bengaluru", "Ahmedabad"],
    contentTypes: ["LinkedIn posts", "Reels", "YouTube Shorts"],
    bestPerformer: "Outcome-led tool demos",
    languageStyle: {
      English: "Sharp and clear",
      Hinglish: "Founder-friendly Hinglish",
      Hindi: "Simple utility Hindi",
      "English + Hindi": "Bilingual tutorial tone"
    },
    categories: ["SaaS", "Productivity", "Hardware"],
    brands: [
      { name: "Notion", reason: "workflow-driven utility audience" },
      { name: "Razorpay", reason: "founder and freelancer overlap" },
      { name: "Logitech", reason: "desk setup and productivity fit" },
      { name: "Canva", reason: "creator tool adoption intent" }
    ],
    contentStyle: "utility-led",
    bestTime: "1 PM"
  },
  Food: {
    audience: "Young families",
    age: "25-34",
    ageShare: 35,
    gender: "73% women",
    buyingPower: "Medium",
    interests: ["quick meals", "family recipes", "kitchen tools"],
    activeHours: ["1 PM", "6 PM", "9 PM"],
    topCities: ["Lucknow", "Jaipur"],
    contentTypes: ["Reels", "Stories", "Recipe carousels"],
    bestPerformer: "Fast recipe tutorials",
    languageStyle: {
      English: "Warm and useful",
      Hinglish: "Home-style Hinglish",
      Hindi: "Simple home Hindi",
      "English + Hindi": "Easy family-friendly mix"
    },
    categories: ["Kitchen tools", "Food delivery", "Grocery"],
    brands: [
      { name: "Instamart", reason: "high intent around quick recipes" },
      { name: "Pigeon", reason: "kitchen tool content fit" },
      { name: "Aashirvaad", reason: "family meal relevance" },
      { name: "Zomato", reason: "food habit audience overlap" }
    ],
    contentStyle: "helpful",
    bestTime: "6 PM"
  },
  Lifestyle: {
    audience: "Wellness-focused women",
    age: "22-32",
    ageShare: 41,
    gender: "77% women",
    buyingPower: "Medium-High",
    interests: ["self-care", "home", "daily rituals"],
    activeHours: ["8 AM", "8 PM", "10 PM"],
    topCities: ["Jaipur", "Ahmedabad"],
    contentTypes: ["Reels", "Stories", "Carousel"],
    bestPerformer: "Routine-led product storytelling",
    languageStyle: {
      English: "Calm and premium",
      Hinglish: "Soft Hinglish",
      Hindi: "Simple and warm",
      "English + Hindi": "Easy aspirational mix"
    },
    categories: ["Home", "Wellness", "Fashion basics"],
    brands: [
      { name: "Wakefit", reason: "home and routine content overlap" },
      { name: "The Sleep Company", reason: "daily ritual fit" },
      { name: "IKEA", reason: "room and setup audience fit" },
      { name: "Mamaearth", reason: "self-care purchase behavior" }
    ],
    contentStyle: "routine-led",
    bestTime: "8 PM"
  }
};

const CITY_CLUSTER = {
  Indore: ["Bhopal", "Ujjain"],
  Jaipur: ["Ajmer", "Kota"],
  Lucknow: ["Kanpur", "Varanasi"],
  Pune: ["Mumbai", "Nashik"],
  Ahmedabad: ["Surat", "Vadodara"],
  Bhopal: ["Indore", "Jabalpur"]
};

const SOURCE_BONUS = {
  upload: 0,
  sample: 4,
  demo: 7
};

const GOAL_HINTS = {
  "Grow audience": "reach and watch time",
  "Get brand deals": "brand trust and buying intent",
  "Sell a product": "clicks and conversions",
  "Boost engagement": "comments and saves"
};

const CAMPAIGN_HINTS = {
  Awareness: "high-reach creator storytelling",
  Conversions: "proof-led content with clear CTAs",
  "Product launch": "launch-week buzz plus reviews",
  "UGC library": "repeatable creator content assets"
};

const wait = (ms = DELAY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const toNumber = (value) => {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(Math.round(value));

const formatCompact = (value) =>
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 1
  }).format(Math.round(value));

const formatFollowerLabel = (value) => {
  const count = Number(value || 0);

  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1).replace(".0", "")}M`;
  }

  if (count >= 1000) {
    return `${(count / 1000).toFixed(count >= 100000 ? 0 : 1).replace(".0", "")}K`;
  }

  return formatNumber(count);
};

const formatInr = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Math.round(value));

const getNicheSignal = (niche) => NICHE_SIGNALS[niche] || NICHE_SIGNALS.Lifestyle;

const getTemplate = (niche) => creatorStrategyTemplates[niche] || creatorStrategyTemplates.Lifestyle;

const getReachBand = (followers) => {
  if (followers >= 250000) {
    return "Scaled creator";
  }

  if (followers >= 100000) {
    return "Brand-ready creator";
  }

  if (followers >= 50000) {
    return "Growing creator";
  }

  return "Emerging creator";
};

const getTierLabel = (city) => {
  if (["Indore", "Jaipur", "Lucknow", "Bhopal"].includes(city)) {
    return "Tier 2";
  }

  if (["Ahmedabad", "Pune"].includes(city)) {
    return "Tier 1.5";
  }

  return "Metro";
};

const getAnalyticsSource = (source) => {
  if (source === "upload" || source === "sample" || source === "demo") {
    return source;
  }

  return "sample";
};

const getLanguageStyle = (signal, language) => signal.languageStyle[language] || signal.languageStyle.English;

const getGamificationSnapshot = (xp, brandReadyPercent, streakDays = 3) => {
  const sortedLevels = [...gamificationLevels].sort((a, b) => a.minXp - b.minXp);
  const currentLevel =
    [...sortedLevels].reverse().find((level) => xp >= level.minXp) || sortedLevels[0];
  const nextLevel = sortedLevels.find((level) => level.minXp > currentLevel.minXp) || currentLevel;
  const progressToNext =
    nextLevel.level === currentLevel.level
      ? 100
      : clamp(
          ((xp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) * 100,
          0,
          100
        );

  return {
    xp,
    level: currentLevel.level,
    label: currentLevel.label,
    streakDays,
    brandReadyPercent: clamp(brandReadyPercent, 0, 100),
    progressToNext: Math.round(progressToNext),
    nextLevelLabel: nextLevel.label,
    unlocks:
      brandReadyPercent >= 85
        ? "High-value brand matches unlocked"
        : brandReadyPercent >= 70
          ? "Brand matches unlocked"
          : "Audience intelligence unlocked"
  };
};

export { getGamificationSnapshot };

const buildAudienceSummary = (profile, signal) => {
  const source = getAnalyticsSource(profile.analyticsSource);
  const followers = toNumber(profile.followers);
  const topCities = [profile.city, ...(CITY_CLUSTER[profile.city] || signal.topCities)].filter(Boolean);
  const ageShare = clamp(signal.ageShare + SOURCE_BONUS[source], 28, 52);
  const purchaseIntentScore = clamp(
    66 +
      Math.round(followers / 12000) +
      SOURCE_BONUS[source] +
      (profile.goal === "Get brand deals" ? 6 : 0),
    58,
    96
  );
  const audienceQuality = clamp(
    68 + Math.round(followers / 18000) + SOURCE_BONUS[source] + (profile.city ? 4 : 0),
    61,
    95
  );

  return {
    age: `${signal.age} (${ageShare}%)`,
    ageGroup: signal.age,
    ageShare,
    gender: signal.gender,
    topCities: topCities.slice(0, 3),
    activeHours: signal.activeHours,
    buyingPower: signal.buyingPower,
    purchaseIntentScore,
    audienceQuality,
    interests: signal.interests,
    engagementPattern: `${signal.bestPerformer} wins most saves and shares.`,
    primaryAudience: `${signal.audience} from ${getTierLabel(profile.city)} cities respond best to ${profile.niche.toLowerCase()} content.`,
    wowMoment:
      audienceQuality >= 90
        ? "Top 5% audience quality detected"
        : purchaseIntentScore >= 88
          ? "High earning potential unlocked"
          : "Strong monetization signals found"
  };
};

const buildBrandMatches = (profile, audienceSummary) => {
  const signal = getNicheSignal(profile.niche);
  const followers = toNumber(profile.followers);
  const baseValue = Math.max(12000, followers * 0.16);

  return signal.brands.slice(0, 4).map((brand, index) => {
    const matchPercent = clamp(
      audienceSummary.purchaseIntentScore + 6 - index * 3 + Math.round(followers / 50000),
      78,
      96
    );

    return {
      brand: brand.name,
      category: signal.categories[Math.min(index, signal.categories.length - 1)],
      matchPercent,
      reason: `${brand.name} is a ${matchPercent}% match because your audience shows ${brand.reason}.`,
      estimatedValue: formatInr(baseValue + index * 4500),
      fit: `${matchPercent}% fit`
    };
  });
};

const buildGrowthTasks = (profile, signal) => [
  {
    id: "upload-analytics",
    label: "Upload fresh insights this week",
    why: "Keeps your AI plan accurate",
    xp: 40,
    done: false
  },
  {
    id: "post-reel",
    label: `Post 1 ${signal.contentTypes[0].toLowerCase()} today`,
    why: `Best chance to lift ${GOAL_HINTS[profile.goal] || "growth"}`,
    xp: 30,
    done: false
  },
  {
    id: "reply-comments",
    label: "Reply to 15 comments",
    why: "Signals stronger community trust",
    xp: 20,
    done: false
  },
  {
    id: "try-brand-angle",
    label: `Test 1 ${signal.categories[0].toLowerCase()} content angle`,
    why: "Unlocks better brand match quality",
    xp: 35,
    done: false
  }
];

const buildWeeklyPlan = (profile, signal) => {
  const template = getTemplate(profile.niche);

  return template.weeklyPlan.map((item, index) => ({
    ...item,
    hook:
      index === 0
        ? "Lead with the result in 3 seconds"
        : index === 1
          ? "Show proof before details"
          : "End with one simple CTA",
    why:
      index === 0
        ? `Built for ${signal.audience.toLowerCase()} and fast attention.`
        : index === 1
          ? `Strong fit for ${signal.categories[0].toLowerCase()} monetization.`
          : `Good for trust and repeat engagement.`,
    time: signal.activeHours[index % signal.activeHours.length]
  }));
};

const buildContentIdeas = (profile) => {
  const template = getTemplate(profile.niche);

  return template.contentIdeas.map((idea, index) => ({
    ...idea,
    angle:
      index === 0 ? "Easy hook" : index === 1 ? "Trust builder" : "Brand-ready story",
    metric:
      index === 0 ? "Expected reach lift: +18%" : index === 1 ? "Expected saves lift: +22%" : "Expected CTR lift: +14%"
  }));
};

const createSavedCreatorCandidate = (creatorSession) => {
  if (!creatorSession) {
    return null;
  }

  const { profile, insights } = creatorSession;

  return {
    id: "saved-creator",
    name: profile.name || "Your Creator Profile",
    handle: "@you",
    niche: profile.niche,
    city: profile.city,
    language: profile.language,
    followers: formatFollowerLabel(toNumber(profile.followers)),
    rawFollowers: toNumber(profile.followers),
    vibe: `${insights.contentStrategy.bestStyle} creator`,
    audience: insights.audienceSummary.primaryAudience,
    engagementRate: insights.contentPerformance.avgEngagementRateValue,
    conversionScore: insights.audienceSummary.purchaseIntentScore,
    purchaseIntent: insights.audienceSummary.purchaseIntentScore,
    audienceQuality: insights.audienceSummary.audienceQuality,
    avgViews: Math.round(toNumber(profile.followers) * 1.9),
    interests: insights.audienceSummary.interests,
    bestFormats: insights.contentStrategy.bestFormats.map((item) => item.label),
    preferredAudience: insights.matchSignals.bestAudience,
    contentStyle: insights.matchSignals.contentStyle
  };
};

const creatorMatchesCampaign = (creator, campaign) => {
  const geography = campaign.geography || "India - Tier 2";
  const nicheMatch = creator.niche === campaign.category ? 28 : creator.niche === campaign.niche ? 24 : 8;
  const audienceMatch =
    creator.preferredAudience === campaign.targetAudience || creator.audience.includes(campaign.targetAudience)
      ? 24
      : 10;
  const geoMatch =
    geography.includes("Tier 2") && ["Indore", "Jaipur", "Lucknow", "Bhopal"].includes(creator.city)
      ? 16
      : geography.includes("India")
        ? 12
        : 7;
  const engagementScore = clamp(Math.round(creator.engagementRate * 2.2), 8, 18);
  const conversionScore = Math.round(creator.conversionScore / 8);
  const styleScore =
    campaign.goal === "Conversions"
      ? creator.contentStyle === "proof-first" || creator.contentStyle === "utility-led"
        ? 12
        : 7
      : campaign.goal === "UGC library"
        ? 10
        : creator.contentStyle === "challenge-led" || creator.contentStyle === "routine-led"
          ? 11
          : 8;

  return clamp(nicheMatch + audienceMatch + geoMatch + engagementScore + conversionScore + styleScore, 58, 97);
};

const createMatchReasons = (creator, campaign, score) => {
  const reasons = [];

  if (creator.niche === campaign.category) {
    reasons.push(`${creator.niche} category fit`);
  }

  if (creator.preferredAudience === campaign.targetAudience) {
    reasons.push("Audience overlap");
  }

  if ((campaign.geography || "").includes("Tier 2") && ["Indore", "Jaipur", "Lucknow", "Bhopal"].includes(creator.city)) {
    reasons.push("Tier 2 relevance");
  }

  if (creator.conversionScore >= 80) {
    reasons.push("Strong conversion score");
  }

  if (score >= 90) {
    reasons.push("High purchase intent");
  }

  return reasons.slice(0, 4);
};

const normalizeMatchOutput = (creator, campaign, score) => {
  const reachBase = Number(creator.rawFollowers || 0) || Number(creator.avgViews || 0) || toNumber(creator.followers) * 1000;
  const estimatedCost = formatInr(Math.max(12000, Math.round(reachBase * 0.11)));

  return {
    ...creator,
    followers: creator.followers,
    fit: `${score}% match`,
    matchPercent: score,
    estimatedCost,
    predictedLift: `Expected CTR lift: +${clamp(Math.round(score / 5), 10, 24)}%`,
    why: `${creator.name} fits because ${createMatchReasons(creator, campaign, score).join(", ").toLowerCase()}.`,
    matchReasons: createMatchReasons(creator, campaign, score)
  };
};

export async function generateCreatorInsights(profile) {
  const signal = getNicheSignal(profile.niche);
  const followers = toNumber(profile.followers);
  const audienceSummary = buildAudienceSummary(profile, signal);
  const brandMatches = buildBrandMatches(profile, audienceSummary);
  const brandReadinessScore = clamp(
    audienceSummary.purchaseIntentScore + Math.round(followers / 18000),
    62,
    97
  );
  const gamification = getGamificationSnapshot(
    145 + Math.round(followers / 900) + SOURCE_BONUS[getAnalyticsSource(profile.analyticsSource)] * 10,
    brandReadinessScore,
    4 + SOURCE_BONUS[getAnalyticsSource(profile.analyticsSource)]
  );

  const insights = {
    tone: signal.languageStyle.English,
    reachBand: getReachBand(followers),
    wowMoments: [
      `Analyzing ${formatNumber(12482 + followers / 4)} audience data points...`,
      audienceSummary.wowMoment,
      `${brandMatches[0].matchPercent}% brand fit found`
    ],
    audienceSummary,
    audienceInsights: {
      ageGroup: audienceSummary.ageGroup,
      primaryAudience: audienceSummary.primaryAudience,
      interests: audienceSummary.interests,
      purchaseIntentScore: audienceSummary.purchaseIntentScore
    },
    contentPerformance: {
      avgEngagementRate: `${(clamp(5.2 + followers / 60000, 5.4, 8.9)).toFixed(1)}%`,
      avgEngagementRateValue: clamp(5.2 + followers / 60000, 5.4, 8.9),
      bestPerformingContentTypes: signal.contentTypes,
      optimalPostingTimes: signal.activeHours,
      bestPerformer: signal.bestPerformer
    },
    contentStrategy: {
      nextPost: `Post at ${signal.bestTime}. Your audience is most active then, which can improve engagement by ~${clamp(18 + SOURCE_BONUS[getAnalyticsSource(profile.analyticsSource)] * 2, 18, 31)}%.`,
      bestFormats: signal.contentTypes.map((item, index) => ({
        label: item,
        lift: `+${18 - index * 4}%`
      })),
      bestTime: signal.bestTime,
      languageStyle: getLanguageStyle(signal, profile.language),
      worksBest: signal.bestPerformer,
      bestStyle: signal.contentStyle.replace("-", " ")
    },
    monetization: {
      bestBrandCategories: signal.categories,
      estimatedEarningPotential: formatInr(Math.max(18000, followers * 0.22)),
      brandDealReadiness: `${brandReadinessScore}%`,
      brandReadinessScore,
      improveToUnlock:
        brandReadinessScore >= 85
          ? "Keep posting proof-led content to reach premium deals."
          : "Post more proof-led content and stronger product CTAs to unlock higher-value deals."
    },
    brandMatches,
    growthSuggestions: [
      `Post 3 ${signal.contentTypes[0].toLowerCase()} per week.`,
      `Focus on ${signal.categories[0].toLowerCase()} angles.`,
      `Use ${getLanguageStyle(signal, profile.language).toLowerCase()} for stronger trust.`
    ],
    growthTasks: buildGrowthTasks(profile, signal),
    gamification,
    matchSignals: {
      bestAudience: signal.audience,
      bestBrandCategories: signal.categories,
      geographyBias: profile.city,
      contentStyle: signal.contentStyle,
      purchaseIntentScore: audienceSummary.purchaseIntentScore
    }
  };

  await wait();
  return insights;
}

export async function generateContentPlan(profile) {
  const signal = getNicheSignal(profile.niche);
  const weeklyPlan = buildWeeklyPlan(profile, signal);
  const contentIdeas = buildContentIdeas(profile);
  const suggestedBrandDeals = buildBrandMatches(profile, buildAudienceSummary(profile, signal)).map((item) => ({
    brand: item.brand,
    fit: item.fit,
    angle: item.reason,
    estimatedValue: item.estimatedValue
  }));

  await wait();

  return {
    weeklyPlan,
    contentIdeas,
    suggestedBrandDeals,
    contentPillars: ["Trust", "Utility", "Product proof"],
    campaignReadiness: clamp(72 + Math.round(toNumber(profile.followers) / 14000), 72, 95),
    narrativeAngle: `${signal.bestPerformer} works best for this audience.`,
    whatToPostNext: {
      title: weeklyPlan[0].title,
      why: weeklyPlan[0].why,
      time: weeklyPlan[0].time
    }
  };
}

export async function matchCreatorsToCampaign(campaign, options = {}) {
  const savedCreator = createSavedCreatorCandidate(options.creatorSession);
  const basePool = savedCreator ? [savedCreator, ...creatorRoster] : [...creatorRoster];
  const discoveryFilters = options.discoveryFilters || {};
  const workingCampaign = {
    category: campaign.category || options.creatorSession?.profile?.niche || "Lifestyle",
    targetAudience: campaign.targetAudience || brandCampaignOptions.audiences[0],
    goal: campaign.goal || brandCampaignOptions.goals[0],
    geography: campaign.geography || brandCampaignOptions.geographies[1],
    desiredOutcome: campaign.desiredOutcome || brandCampaignOptions.outcomes[0]
  };

  const filteredPool = basePool.filter((creator) => {
    const matchesNiche =
      !discoveryFilters.niche || discoveryFilters.niche === "All" || creator.niche === discoveryFilters.niche;
    const matchesEngagement =
      !discoveryFilters.minEngagement ||
      Number(creator.engagementRate) >= Number(discoveryFilters.minEngagement);
    const matchesConversion =
      !discoveryFilters.minConversion ||
      Number(creator.conversionScore) >= Number(discoveryFilters.minConversion);

    return matchesNiche && matchesEngagement && matchesConversion;
  });

  const poolToScore = filteredPool.length ? filteredPool : basePool;

  const ranked = poolToScore
    .map((creator) => {
      const score = creatorMatchesCampaign(creator, workingCampaign);

      return normalizeMatchOutput(
        {
          ...creator,
          followers: creator.followers,
          avgViews: creator.avgViews || Math.round(toNumber(creator.followers) * 1.6)
        },
        workingCampaign,
        score
      );
    })
    .sort((a, b) => b.matchPercent - a.matchPercent);

  await wait();
  return ranked.slice(0, 5);
}

export async function generateCampaignStrategy(input, options = {}) {
  const matchedCreators =
    options.matchedCreators && options.matchedCreators.length
      ? options.matchedCreators
      : await matchCreatorsToCampaign(input, options);
  const category = input.category || options.creatorSession?.profile?.niche || matchedCreators[0]?.niche || "Lifestyle";
  const topCreator = matchedCreators[0];
  const totalCreatorViews = matchedCreators.reduce((sum, creator) => sum + Number(creator.avgViews || 0), 0);
  const projectedViews = Math.max(totalCreatorViews * 1.15, toNumber(input.budget) * 14);
  const projectedConversions = Math.max(
    Math.round((projectedViews * clamp(topCreator?.conversionScore || 76, 65, 94)) / 5200),
    48
  );
  const projectedCtr = clamp(1.3 + (topCreator?.conversionScore || 76) / 100, 1.5, 2.9).toFixed(1);
  const platformMix = [...new Set(matchedCreators.flatMap((creator) => creator.bestFormats || []))].slice(0, 3);

  await wait();

  return {
    campaignName: `${category} ${input.goal} Sprint`,
    headline: `AI recommends a ${category.toLowerCase()} creator push for ${input.desiredOutcome.toLowerCase()}.`,
    strategy: `Lead with ${CAMPAIGN_HINTS[input.goal] || "simple creator content"}. Keep the message local, clear, and proof-led so ${input.targetAudience.toLowerCase()} moves faster from view to action.`,
    strategyBullets: [
      `Goal: ${input.goal}`,
      `Audience: ${input.targetAudience}`,
      `Geography: ${input.geography}`
    ],
    idealCreatorProfile: [
      `${category} creator with 6%+ engagement`,
      `Strong fit in ${input.geography}`,
      `Audience similar to ${input.targetAudience.toLowerCase()}`
    ],
    suggestedCreators: matchedCreators,
    matchPool: matchedCreators,
    expectedOutcomes: [
      `${formatCompact(projectedViews)} projected views`,
      `${projectedCtr}% expected CTR`,
      `${formatNumber(projectedConversions)} projected conversions`
    ],
    deliverables: [
      "1 launch reel per creator",
      "2 story frames with CTA",
      "1 proof-led follow-up piece",
      "UGC edits for paid reuse"
    ],
    timeline: [
      { phase: "Brief", date: "Day 1", summary: "Lock hook, CTA, and creator list." },
      { phase: "Draft", date: "Day 2-3", summary: "Creators submit first cuts." },
      { phase: "Go live", date: "Day 4-6", summary: "Launch creators in waves." },
      { phase: "Optimize", date: "Day 7", summary: "Double down on the best hook." }
    ],
    flow: [
      { step: "Define", summary: `${input.goal} with ${formatInr(toNumber(input.budget))} budget.` },
      { step: "Design", summary: `Use ${topCreator?.contentStyle || "proof-led"} content that feels native.` },
      { step: "Discover", summary: `${matchedCreators.length} strong creator fits shortlisted.` },
      { step: "Test", summary: "Start with one winning hook and one CTA." },
      { step: "Analytics", summary: `Track views, CTR, and ${input.desiredOutcome.toLowerCase()}.` }
    ],
    forecast: {
      projectedViews: formatCompact(projectedViews),
      projectedCtr: `${projectedCtr}%`,
      projectedConversions: formatNumber(projectedConversions)
    },
    contextSignal: options.creatorSession
      ? `Using saved ${options.creatorSession.profile.niche.toLowerCase()} creator intelligence`
      : "Using live creator discovery data",
    successMetric: `Optimize for ${input.desiredOutcome.toLowerCase()}`,
    audiencePulse: `${input.targetAudience} reacts best to simple proof, short hooks, and clear CTAs.`,
    creativeDirection: `Keep it simple: show the result first, explain in 2 points, then end with one action.`,
    testingPlan: [
      "Test one hook with urgency",
      "Test one creator with stronger proof",
      "Keep CTA identical across creators"
    ],
    nextAction: "Approve the top 3 creators and send the brief.",
    creatorFitNote: topCreator
      ? `${topCreator.name} is the lead pick at ${topCreator.matchPercent}% because the audience and category align well.`
      : "AI is ready to shortlist creators once the brief is complete."
  };
}

export async function generateAnalytics(campaign, options = {}) {
  const input = campaign.input || campaign;
  const strategy =
    campaign.strategy ||
    (await generateCampaignStrategy(input, {
      ...options,
      matchedCreators: campaign.matchedCreators
    }));
  const matchedCreators =
    campaign.matchedCreators && campaign.matchedCreators.length
      ? campaign.matchedCreators
      : strategy.suggestedCreators;
  const totalViewsBase = matchedCreators.reduce((sum, creator) => sum + Number(creator.avgViews || 0), 0);
  const avgEngagement = matchedCreators.reduce((sum, creator) => sum + Number(creator.engagementRate || 0), 0) /
    Math.max(matchedCreators.length, 1);
  const ctrValue = clamp(1.4 + matchedCreators.reduce((sum, creator) => sum + Number(creator.conversionScore || 0), 0) / (matchedCreators.length * 120), 1.6, 3.0);
  const views = Math.max(Math.round(totalViewsBase * 1.18), 140000);
  const engagements = Math.round(views * (avgEngagement / 100) * 0.42);
  const conversions = Math.max(Math.round((views * ctrValue) / 130), 110);
  const brandReadyPercent =
    options.creatorSession?.insights?.gamification?.brandReadyPercent || 76;

  await wait();

  return {
    campaignName: strategy.campaignName,
    status: "Active",
    phase: "Launch week",
    owner: "AI Campaign Coach",
    launchWindow: "This week",
    overview: `${strategy.campaignName} is live with ${matchedCreators.length} creators. AI is watching views, clicks, and conversions to tell the team what to do next.`,
    analytics: [
      {
        label: "Views",
        value: formatCompact(views),
        change: "+18%",
        hint: "Momentum is building"
      },
      {
        label: "Engagement",
        value: formatCompact(engagements),
        change: `${avgEngagement.toFixed(1)}% rate`,
        hint: "Healthy creator response"
      },
      {
        label: "CTR",
        value: `${ctrValue.toFixed(1)}%`,
        change: "+0.3 pts",
        hint: "Proof-led hooks are winning"
      },
      {
        label: "Conversions",
        value: formatNumber(conversions),
        change: "+22%",
        hint: "Strong purchase intent"
      }
    ],
    health: {
      headline: "Campaign is tracking above baseline",
      summary: `AI sees the best response from ${matchedCreators[0]?.name || "the top creator"} and wants more proof-led edits in the next 24 hours.`,
      metrics: [
        { label: "Creators live", value: matchedCreators.length },
        { label: "Best channel", value: strategy.platformMix?.[0] || "Reels" },
        { label: "On-track tasks", value: "8/10" }
      ]
    },
    rewards: {
      xpEarned: 85,
      streakDays: options.creatorSession?.insights?.gamification?.streakDays || 5,
      unlocked: "High earning potential unlocked",
      nextMilestone: "92% brand fit",
      brandReadyPercent
    },
    nextActions: [
      `Ask ${matchedCreators[0]?.name || "the lead creator"} for one more proof cut.`,
      "Boost the top story CTA tonight.",
      "Reuse the best reel as a paid ad."
    ],
    timelineView: strategy.timeline,
    deliverablesChecklist: strategy.deliverables.map((label, index) => ({
      label,
      owner: index < 2 ? "Creator" : "Brand",
      done: index === 0
    })),
    statusTracker: [
      { label: "Brief approved", state: "Done" },
      { label: "Creators confirmed", state: "Done" },
      { label: "Launch wave 1", state: "In progress" },
      { label: "Optimization round", state: "Upcoming" }
    ],
    channelPerformance: (strategy.platformMix || ["Reels", "Stories", "Shorts"]).map((channel, index) => ({
      channel,
      views: formatCompact(views * [0.46, 0.31, 0.23][index] || views * 0.2),
      engagement: formatCompact(engagements * [0.44, 0.32, 0.24][index] || engagements * 0.2),
      ctr: `${(ctrValue + (index === 0 ? 0.2 : index === 1 ? 0 : -0.1)).toFixed(1)}%`,
      conversions: formatNumber(conversions * [0.45, 0.33, 0.22][index] || conversions * 0.2),
      share: [46, 31, 23][index] || 20
    })),
    funnel: [
      { stage: "Reached", value: formatCompact(views), width: 100 },
      { stage: "Profile visits", value: formatCompact(views * 0.12), width: 72 },
      { stage: "Clicks", value: formatCompact(views * (ctrValue / 100)), width: 49 },
      { stage: "Checkouts", value: formatCompact(conversions * 1.6), width: 28 },
      { stage: "Conversions", value: formatNumber(conversions), width: 18 }
    ],
    creatorPerformance: matchedCreators.slice(0, 3).map((creator, index) => ({
      name: creator.name,
      status: index === 0 ? "Top performer" : index === 1 ? "Reliable closer" : "Ramping",
      content: `${creator.bestFormats?.[0] || "Reel"} with ${creator.matchReasons[0]?.toLowerCase() || "clear proof"}`,
      views: formatCompact((creator.avgViews || 80000) * (index === 0 ? 1.05 : 0.82)),
      engagement: `${Number(creator.engagementRate).toFixed(1)}%`,
      ctr: `${clamp(ctrValue + 0.2 - index * 0.1, 1.5, 3.2).toFixed(1)}%`,
      conversions: formatNumber(conversions * (index === 0 ? 0.42 : index === 1 ? 0.33 : 0.25))
    })),
    creators: matchedCreators.slice(0, 4).map((creator, index) => ({
      ...creator,
      status: index === 0 ? "Active" : index === 1 ? "Active" : index === 2 ? "Pending" : "Completed",
      deliverables: strategy.deliverables.slice(0, 2),
      assetState: index === 0 ? "Final cut approved" : index === 1 ? "Waiting for revised CTA" : "Brief shared",
      due: index === 0 ? "Today, 8 PM" : index === 1 ? "Tomorrow, 11 AM" : "Tomorrow, 6 PM"
    })),
    comments: [
      {
        author: "AI Campaign Coach",
        message: `Top signal: ${matchedCreators[0]?.name || "Lead creator"} is driving the highest click quality.`
      },
      {
        author: "Brand team",
        message: "Please keep the CTA simple and keep the product shot in the first 5 seconds."
      }
    ],
    activity: [
      { title: "First reel approved", owner: "Creator team", time: "10 min ago" },
      { title: "CTA updated for story set", owner: "Brand team", time: "28 min ago" },
      { title: "Analytics refresh completed", owner: "AI engine", time: "1 hr ago" }
    ],
    board: {
      Pending: [
        { title: "Collect revised story frame", owner: "Creator", due: "Today" },
        { title: "Approve paid usage rights", owner: "Brand", due: "Today" }
      ],
      Active: [
        { title: "Launch wave 1 creators", owner: "Campaign", due: "Now" },
        { title: "Monitor first 6-hour CTR", owner: "AI", due: "Tonight" }
      ],
      Completed: [
        { title: "Finalize brief", owner: "Brand", due: "Done" },
        { title: "Shortlist creators", owner: "AI", due: "Done" }
      ]
    }
  };
}

export async function answerCopilotQuery(query, state = {}) {
  const normalized = String(query || "").toLowerCase();
  const creator = state.creatorSession;
  const campaign = state.campaignSession;
  const workspace = state.workspaceSession;

  await wait(240);

  if (normalized.includes("post")) {
    return {
      title: "What to post today",
      body:
        creator?.insights?.contentStrategy?.nextPost ||
        "Post one short reel today. Keep the hook simple and show the result first."
    };
  }

  if (normalized.includes("grow")) {
    const topTask = creator?.insights?.growthTasks?.find((task) => !task.done);

    return {
      title: "Grow faster",
      body: topTask
        ? `${topTask.label}. It matters because ${topTask.why.toLowerCase()}.`
        : "Post 3 short reels this week and publish at your peak audience hour."
    };
  }

  if (normalized.includes("brand") || normalized.includes("deal")) {
    const bestBrand = creator?.insights?.brandMatches?.[0];

    return {
      title: "Best brand fit",
      body: bestBrand
        ? `${bestBrand.brand} is your best fit at ${bestBrand.matchPercent}%. ${bestBrand.reason}`
        : "Upload creator insights first so AI can rank your best brand fits."
    };
  }

  if (normalized.includes("campaign")) {
    return {
      title: "Campaign idea",
      body: campaign?.strategy?.nextAction
        ? `${campaign.strategy.nextAction} Then test one hook and one CTA.`
        : creator?.profile?.niche
          ? `Run a simple ${creator.profile.niche.toLowerCase()} campaign with proof-led creator content and one clear CTA.`
          : "Start with one clear goal, one audience, and 3 creators."
    };
  }

  if (normalized.includes("creator") || normalized.includes("pick")) {
    const topCreator = campaign?.matchedCreators?.[0];

    return {
      title: "Who to pick",
      body: topCreator
        ? `${topCreator.name} is the top pick at ${topCreator.matchPercent}% because ${topCreator.matchReasons.join(", ").toLowerCase()}.`
        : "Generate a campaign brief and AI will rank the best creators for you."
    };
  }

  if (workspace?.nextActions?.length) {
    return {
      title: "Next move",
      body: workspace.nextActions[0]
    };
  }

  return {
    title: "AI Co-pilot",
    body: "Ask about what to post, how to grow, brand fit, or what campaign to run next."
  };
}
