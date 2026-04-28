import {
  brandCampaignOptions,
  creatorRoster,
  creatorStrategyTemplates,
  gamificationLevels
} from "@/data/mockData";
import { parseInstagramData } from "@/utils/dataParser";

const DELAY_MS = 420;

const NICHE_SIGNALS = {
  Beauty: {
    audience: "Gen Z shoppers",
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
    contentStyle: "proof-first"
  },
  Fitness: {
    audience: "Wellness-focused women",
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
    contentStyle: "challenge-led"
  },
  Tech: {
    audience: "Founders and freelancers",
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
    contentStyle: "utility-led"
  },
  Food: {
    audience: "Young families",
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
    contentStyle: "helpful"
  },
  Lifestyle: {
    audience: "Wellness-focused women",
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
    contentStyle: "routine-led"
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
  manual: 1,
  sample: 4,
  upload: 6,
  demo: 8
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

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const wait = (ms = DELAY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

const toNumber = (value) => {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const toPercentNumber = (value, fallback = 0) => {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : fallback;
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

const unique = (items) => [...new Set(items.filter(Boolean))];

const normalizeNiche = (value) => {
  if (value === "SaaS") {
    return "Tech";
  }

  return NICHE_SIGNALS[value] ? value : "Lifestyle";
};

const getAnalyticsSource = (source) => {
  if (source === "upload" || source === "manual" || source === "sample" || source === "demo") {
    return source;
  }

  return "manual";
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

const getNicheSignal = (niche) => NICHE_SIGNALS[normalizeNiche(niche)] || NICHE_SIGNALS.Lifestyle;

const getTemplate = (niche) =>
  creatorStrategyTemplates[normalizeNiche(niche)] || creatorStrategyTemplates.Lifestyle;

const getLanguageStyle = (signal, language) => signal.languageStyle[language] || signal.languageStyle.English;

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

const getDesiredOutcome = (goal) => {
  if (goal === "Awareness") {
    return "Content reach";
  }

  if (goal === "UGC library") {
    return "UGC assets";
  }

  if (goal === "Product launch") {
    return "Sales";
  }

  return "Sales";
};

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

const normalizeProfile = (rawProfile = {}) => {
  const niche = normalizeNiche(rawProfile.niche);
  const city = rawProfile.city || rawProfile.location || "Indore";
  const followers = Math.max(1200, toNumber(rawProfile.followers) || 18000);
  const engagement = toPercentNumber(rawProfile.engagement, clamp(5.4 + followers / 70000, 4.8, 8.8));

  return {
    ...rawProfile,
    niche,
    city,
    location: rawProfile.location || city,
    followers: String(followers),
    engagement: engagement.toFixed(1),
    language: rawProfile.language || "English + Hindi",
    goal: rawProfile.goal || "Get brand deals",
    analyticsSource: getAnalyticsSource(rawProfile.analyticsSource),
    uploadName: rawProfile.uploadName || ""
  };
};

const buildAudienceSummary = (profile, parsedAnalytics) => ({
  age: `${parsedAnalytics.audience.ageGroup} (${parsedAnalytics.audience.ageShare}%)`,
  ageGroup: parsedAnalytics.audience.ageGroup,
  ageShare: parsedAnalytics.audience.ageShare,
  gender: parsedAnalytics.audience.genderLabel,
  topCities: parsedAnalytics.audience.topCities,
  activeHours: parsedAnalytics.audience.activeHours,
  buyingPower: parsedAnalytics.audience.buyingPower,
  purchaseIntentScore: parsedAnalytics.audience.purchaseIntentScore,
  audienceQuality: parsedAnalytics.audience.audienceQualityScore,
  interests: parsedAnalytics.audience.interests,
  engagementPattern: parsedAnalytics.audience.engagementPattern,
  primaryAudience: `${parsedAnalytics.audience.primaryAudience} respond best to ${profile.niche.toLowerCase()} content.`,
  wowMoment: parsedAnalytics.audience.wowMoment,
  confidenceScore: parsedAnalytics.confidenceScore,
  dataPointsAnalyzed: parsedAnalytics.dataPointsAnalyzed
});

const buildStrategyOutput = (profile, signal, parsedAnalytics) => {
  const source = getAnalyticsSource(profile.analyticsSource);
  const expectedLift = clamp(
    Math.round(parsedAnalytics.behavior.hookRetention / 2) -
      3 +
      Math.round(parsedAnalytics.behavior.engagementRate / 1.6) +
      SOURCE_BONUS[source],
    18,
    31
  );

  return {
    recommendation: `Post at ${parsedAnalytics.audience.activeTime} for +${expectedLift}% engagement`,
    nextPost: `Post at ${parsedAnalytics.audience.activeTime}. Your audience is most active then, which can improve engagement by ~${expectedLift}%.`,
    whatToPost: `${parsedAnalytics.summary.bestPerformer} using ${parsedAnalytics.audience.contentType.toLowerCase()}`,
    whenToPost: parsedAnalytics.audience.activeTime,
    expectedLift: `+${expectedLift}%`,
    why: `Your audience is strongest at ${parsedAnalytics.audience.activeTime}, and ${parsedAnalytics.audience.contentType.toLowerCase()} already holds ${parsedAnalytics.behavior.hookRetention}% hook retention.`,
    bestFormats: parsedAnalytics.audience.contentMix.map((label, index) => ({
      label,
      lift: `+${Math.max(expectedLift - index * 4, 9)}%`,
      reason:
        index === 0
          ? parsedAnalytics.summary.audienceHeadline
          : index === 1
            ? "Good for repeat engagement and saves."
            : "Helps brands see proof and trust."
    })),
    bestTime: parsedAnalytics.audience.activeTime,
    languageStyle: getLanguageStyle(signal, profile.language),
    worksBest: parsedAnalytics.summary.bestPerformer,
    bestStyle: signal.contentStyle.replace("-", " "),
    contentType: parsedAnalytics.audience.contentType
  };
};

const buildMonetizationOutput = (profile, signal, parsedAnalytics, followers) => {
  const readinessScore = clamp(
    parsedAnalytics.audience.purchaseIntentScore +
      Math.round(followers / 18000) +
      (profile.goal === "Get brand deals" ? 4 : 0),
    62,
    97
  );
  const estimatedBase = Math.max(
    18000,
    Math.round(followers * 0.2 + parsedAnalytics.behavior.engagementRate * 950)
  );
  const lowerBand = Math.round(estimatedBase * 0.75);
  const upperBand = Math.round(estimatedBase * 1.35);

  return {
    bestBrandCategories: signal.categories,
    estimatedEarningPotential: formatInr(estimatedBase),
    monthlyRange: `${formatInr(lowerBand)} - ${formatInr(upperBand)}`,
    brandDealReadiness: `${readinessScore}%`,
    brandReadinessScore: readinessScore,
    improveToUnlock:
      readinessScore >= 88
        ? "Keep posting proof-led content."
        : readinessScore >= 78
          ? "Add more product proof and clearer CTAs."
          : "Build consistency with 3 focused posts this week.",
    reasoning: `${parsedAnalytics.audience.purchaseIntentScore}/100 purchase intent and ${parsedAnalytics.behavior.engagementRate.toFixed(1)}% engagement support this estimate.`
  };
};

const buildBrandMatchesOutput = (profile, signal, parsedAnalytics, followers) => {
  const baseValue = Math.max(
    12000,
    Math.round(followers * 0.16 + parsedAnalytics.audience.purchaseIntentScore * 140)
  );

  return signal.brands.slice(0, 4).map((brand, index) => {
    const estimatedValueNumber = baseValue + index * 4500;
    const score = clamp(
      parsedAnalytics.audience.purchaseIntentScore +
        Math.round(parsedAnalytics.behavior.engagementRate) +
        5 -
        index * 3 +
        (profile.goal === "Get brand deals" ? 2 : 0),
      78,
      96
    );

      return {
        brand: brand.name,
        category: signal.categories[Math.min(index, signal.categories.length - 1)],
        score,
        matchPercent: score,
        fit: `${score}% match`,
        estimatedValue: formatInr(estimatedValueNumber),
        estimatedRange: `${formatInr(Math.round(estimatedValueNumber * 0.85))} - ${formatInr(Math.round(estimatedValueNumber * 2.2))}`,
        reason: `${score}% fit because your ${profile.niche.toLowerCase()} audience shows ${parsedAnalytics.audience.interests[0]} intent. ${brand.reason}.`
      };
    });
};

const buildGrowthTasks = (profile, signal, strategy) => [
  {
    id: "post-reel",
    label: "Post reel",
    why: `Post at ${strategy.bestTime} for ${strategy.expectedLift} engagement`,
    xp: 10,
    rewardXp: 10,
    done: false
  },
  {
    id: "try-brand-angle",
    label: "Try product content",
    why: `Best chance to lift ${GOAL_HINTS[profile.goal] || "growth"}`,
    xp: 20,
    rewardXp: 20,
    done: false
  },
  {
    id: "upload-analytics",
    label: "Upload fresh insights this week",
    why: "Keeps your AI plan accurate",
    xp: 15,
    rewardXp: 15,
    done: false
  },
  {
    id: "reply-comments",
    label: "Reply to 15 comments",
    why: "Signals stronger community trust",
    xp: 15,
    rewardXp: 15,
    done: false
  }
];

const buildWeeklyPlan = (profile, signal, parsedAnalytics) => {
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
          : "Good for trust and repeat engagement.",
    time: parsedAnalytics.audience.activeHours[index % parsedAnalytics.audience.activeHours.length]
  }));
};

const buildContentIdeas = (profile, parsedAnalytics) => {
  const template = getTemplate(profile.niche);
  const topLift = clamp(
    Math.round(parsedAnalytics.behavior.engagementRate * 2.5) + 4,
    14,
    28
  );

  return template.contentIdeas.map((idea, index) => ({
    ...idea,
    angle:
      index === 0 ? "Easy hook" : index === 1 ? "Trust builder" : "Brand-ready story",
    metric:
      index === 0
        ? `Expected reach lift: +${topLift}%`
        : index === 1
          ? `Expected saves lift: +${Math.max(topLift - 3, 12)}%`
          : `Expected CTR lift: +${Math.max(topLift - 6, 10)}%`
  }));
};

const buildCreatorContext = (rawProfile) => {
  const profile = normalizeProfile(rawProfile);
  const signal = getNicheSignal(profile.niche);
  const parsedAnalytics = parseInstagramData(profile);
  const followers = parsedAnalytics.followers;
  const audienceSummary = buildAudienceSummary(profile, parsedAnalytics);
  const contentStrategy = buildStrategyOutput(profile, signal, parsedAnalytics);
  const monetization = buildMonetizationOutput(profile, signal, parsedAnalytics, followers);
  const brandMatches = buildBrandMatchesOutput(profile, signal, parsedAnalytics, followers);
  const gamification = getGamificationSnapshot(
    145 + Math.round(followers / 900) + SOURCE_BONUS[getAnalyticsSource(profile.analyticsSource)] * 10,
    monetization.brandReadinessScore,
    4 + SOURCE_BONUS[getAnalyticsSource(profile.analyticsSource)]
  );
  const growthTasks = buildGrowthTasks(profile, signal, contentStrategy);
  const weeklyPlan = buildWeeklyPlan(profile, signal, parsedAnalytics);
  const contentIdeas = buildContentIdeas(profile, parsedAnalytics);

  return {
    profile,
    signal,
    parsedAnalytics,
    followers,
    audienceSummary,
    contentStrategy,
    monetization,
    brandMatches,
    gamification,
    growthTasks,
    weeklyPlan,
    contentIdeas
  };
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
    niche: normalizeNiche(profile.niche),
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

const normalizeCampaignInput = (campaign = {}, options = {}) => {
  const rawCategory = campaign.category || options.creatorSession?.profile?.niche || "Lifestyle";

  return {
    ...campaign,
    goal: campaign.goal || brandCampaignOptions.goals[0],
    budget: String(Math.max(10000, toNumber(campaign.budget) || 20000)),
    rawCategory,
    category: normalizeNiche(rawCategory),
    targetAudience: campaign.targetAudience || brandCampaignOptions.audiences[0],
    geography: campaign.geography || brandCampaignOptions.geographies[1],
    desiredOutcome: campaign.desiredOutcome || getDesiredOutcome(campaign.goal || brandCampaignOptions.goals[0])
  };
};

const creatorMatchesCampaign = (creator, campaign) => {
  const geography = campaign.geography || "India - Tier 2";
  const nicheMatch = creator.niche === campaign.category ? 28 : 10;
  const audienceMatch =
    creator.preferredAudience === campaign.targetAudience || creator.audience.includes(campaign.targetAudience)
      ? 24
      : 11;
  const geoMatch =
    geography.includes("Tier 2") && ["Indore", "Jaipur", "Lucknow", "Bhopal"].includes(creator.city)
      ? 16
      : geography.includes("India")
        ? 12
        : 7;
  const engagementScore = clamp(Math.round(Number(creator.engagementRate || 0) * 2.1), 8, 18);
  const conversionScore = Math.round(Number(creator.conversionScore || 72) / 8);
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

  if (Number(creator.conversionScore || 0) >= 80) {
    reasons.push("Strong conversion score");
  }

  if (score >= 90) {
    reasons.push("High purchase intent");
  }

  return reasons.slice(0, 4);
};

const normalizeMatchOutput = (creator, campaign, score) => {
  const reachBase =
    Number(creator.rawFollowers || 0) ||
    Number(creator.avgViews || 0) ||
    toNumber(creator.followers) * 1000;
  const estimatedCost = formatInr(Math.max(12000, Math.round(reachBase * 0.11)));
  const matchReasons = createMatchReasons(creator, campaign, score);

  return {
    ...creator,
    followers: creator.followers,
    fit: `${score}% match`,
    matchPercent: score,
    estimatedCost,
    predictedLift: `Expected CTR lift: +${clamp(Math.round(score / 5), 10, 24)}%`,
    why: `${creator.name} fits because ${matchReasons.join(", ").toLowerCase()}.`,
    matchReasons
  };
};

export { parseInstagramData, getGamificationSnapshot };

export async function generateInsights(profile) {
  const context = buildCreatorContext(profile);

  await wait();

  return {
    audienceSummary: context.audienceSummary,
    dataPointsAnalyzed: formatNumber(context.parsedAnalytics.dataPointsAnalyzed),
    confidenceScore: `${context.parsedAnalytics.confidenceScore}%`,
    summaryPoints: [
      `Age: ${context.audienceSummary.age}`,
      `Gender: ${context.audienceSummary.gender}`,
      `Top city: ${context.audienceSummary.topCities[0]}`,
      `Active time: ${context.parsedAnalytics.audience.activeTime}`
    ],
    reason: `${context.audienceSummary.primaryAudience} ${context.parsedAnalytics.summary.audienceHeadline}`
  };
}

export async function generateStrategy(profile) {
  const context = buildCreatorContext(profile);

  await wait();

  return {
    ...context.contentStrategy,
    weeklyPlan: context.weeklyPlan,
    contentIdeas: context.contentIdeas,
    whatToPostNext: {
      title: context.weeklyPlan[0].title,
      why: context.weeklyPlan[0].why,
      time: context.weeklyPlan[0].time
    }
  };
}

export async function generateMonetization(profile) {
  const context = buildCreatorContext(profile);

  await wait();

  return context.monetization;
}

export async function matchBrands(profile) {
  const context = buildCreatorContext(profile);

  await wait();

  return context.brandMatches;
}

export async function generateCreatorInsights(profile) {
  const context = buildCreatorContext(profile);

  await wait();

  return {
    tone: getLanguageStyle(context.signal, context.profile.language),
    reachBand: getReachBand(context.followers),
    wowMoments: [
      `Analyzing ${formatNumber(context.parsedAnalytics.dataPointsAnalyzed)} audience data points...`,
      context.audienceSummary.wowMoment,
      `${context.brandMatches[0].matchPercent}% brand fit found`
    ],
    audienceSummary: context.audienceSummary,
    audienceInsights: {
      ageGroup: context.audienceSummary.ageGroup,
      primaryAudience: context.audienceSummary.primaryAudience,
      interests: context.audienceSummary.interests,
      purchaseIntentScore: context.audienceSummary.purchaseIntentScore
    },
    contentPerformance: {
      avgEngagementRate: `${context.parsedAnalytics.behavior.engagementRate.toFixed(1)}%`,
      avgEngagementRateValue: context.parsedAnalytics.behavior.engagementRate,
      bestPerformingContentTypes: context.parsedAnalytics.audience.contentMix,
      optimalPostingTimes: context.parsedAnalytics.audience.activeHours,
      bestPerformer: context.parsedAnalytics.summary.bestPerformer
    },
    contentStrategy: context.contentStrategy,
    monetization: context.monetization,
    brandMatches: context.brandMatches,
    growthTasks: context.growthTasks,
    gamification: context.gamification,
    matchSignals: {
      bestAudience: context.signal.audience,
      bestBrandCategories: context.signal.categories,
      geographyBias: context.profile.city,
      contentStyle: context.signal.contentStyle,
      purchaseIntentScore: context.audienceSummary.purchaseIntentScore
    }
  };
}

export async function generateContentPlan(profile) {
  const context = buildCreatorContext(profile);

  await wait();

  return {
    weeklyPlan: context.weeklyPlan,
    contentIdeas: context.contentIdeas,
    contentPillars: ["Trust", "Utility", "Product proof"],
    campaignReadiness: clamp(context.monetization.brandReadinessScore - 4, 72, 95),
    narrativeAngle: `${context.parsedAnalytics.summary.bestPerformer} works best for this audience.`,
    whatToPostNext: {
      title: context.weeklyPlan[0].title,
      why: context.weeklyPlan[0].why,
      time: context.weeklyPlan[0].time
    }
  };
}

export async function matchCreatorsToCampaign(campaign, options = {}) {
  const savedCreator = createSavedCreatorCandidate(options.creatorSession);
  const basePool = savedCreator ? [savedCreator, ...creatorRoster] : [...creatorRoster];
  const discoveryFilters = options.discoveryFilters || {};
  const workingCampaign = normalizeCampaignInput(campaign, options);

  const filteredPool = basePool.filter((creator) => {
    const matchesNiche =
      !discoveryFilters.niche ||
      discoveryFilters.niche === "All" ||
      normalizeNiche(creator.niche) === normalizeNiche(discoveryFilters.niche);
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
      const normalizedCreator = {
        ...creator,
        niche: normalizeNiche(creator.niche),
        avgViews: creator.avgViews || Math.round(toNumber(creator.followers) * 1.6)
      };
      const score = creatorMatchesCampaign(normalizedCreator, workingCampaign);
      return normalizeMatchOutput(normalizedCreator, workingCampaign, score);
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
  const normalizedCampaign = normalizeCampaignInput(input, options);
  const categoryLabel = input.category || normalizedCampaign.rawCategory || matchedCreators[0]?.niche || "Lifestyle";
  const topCreator = matchedCreators[0];
  const totalCreatorViews = matchedCreators.reduce((sum, creator) => sum + Number(creator.avgViews || 0), 0);
  const projectedViews = Math.max(totalCreatorViews * 1.15, toNumber(normalizedCampaign.budget) * 14);
  const projectedConversions = Math.max(
    Math.round((projectedViews * clamp(topCreator?.conversionScore || 76, 65, 94)) / 5200),
    48
  );
  const projectedCtr = clamp(1.3 + (topCreator?.conversionScore || 76) / 100, 1.5, 2.9).toFixed(1);
  const platformMix = unique(matchedCreators.flatMap((creator) => creator.bestFormats || [])).slice(0, 3);

  await wait();

  return {
    campaignName: `${categoryLabel} ${normalizedCampaign.goal} Sprint`,
    headline: `AI recommends a ${categoryLabel.toLowerCase()} creator push for ${normalizedCampaign.desiredOutcome.toLowerCase()}.`,
    strategy: `Lead with ${CAMPAIGN_HINTS[normalizedCampaign.goal] || "simple creator content"}. Keep it clear, local, and proof-led.`,
    idealCreatorProfile: [
      `${categoryLabel} creator with 6%+ engagement`,
      `Strong fit in ${normalizedCampaign.geography}`,
      `Audience similar to ${normalizedCampaign.targetAudience.toLowerCase()}`
    ],
    suggestedCreators: matchedCreators,
    matchPool: matchedCreators,
    expectedOutcomes: [
      `${formatCompact(projectedViews)} projected views`,
      `${projectedCtr}% expected CTR`,
      `${formatNumber(projectedConversions)} projected conversions`
    ],
    expectedResults: [
      `${formatCompact(projectedViews)} views`,
      `${projectedCtr}% CTR`,
      `${formatNumber(projectedConversions)} conversions`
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
      { step: "Define", summary: `${normalizedCampaign.goal} with ${formatInr(toNumber(normalizedCampaign.budget))} budget.` },
      { step: "Design", summary: `Use ${topCreator?.contentStyle || "proof-led"} content that feels native.` },
      { step: "Discover", summary: `${matchedCreators.length} strong creator fits shortlisted.` },
      { step: "Test", summary: "Start with one winning hook and one CTA." },
      { step: "Analytics", summary: `Track views, CTR, and ${normalizedCampaign.desiredOutcome.toLowerCase()}.` }
    ],
    forecast: {
      projectedViews: formatCompact(projectedViews),
      projectedCtr: `${projectedCtr}%`,
      projectedConversions: formatNumber(projectedConversions)
    },
    platformMix,
    contextSignal: options.creatorSession
      ? `Using saved ${options.creatorSession.profile.niche.toLowerCase()} creator intelligence`
      : "Using live creator discovery data",
    successMetric: `Optimize for ${normalizedCampaign.desiredOutcome.toLowerCase()}`,
    creativeDirection: "Keep it simple: show the result first, explain in 2 points, then end with one action.",
    testingPlan: [
      "Test one hook with urgency",
      "Test one creator with stronger proof",
      "Keep CTA identical across creators"
    ],
    nextAction: "Approve the top 3 creators and send the brief."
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
  const avgEngagement =
    matchedCreators.reduce((sum, creator) => sum + Number(creator.engagementRate || 0), 0) /
    Math.max(matchedCreators.length, 1);
  const ctrValue = clamp(
    1.4 +
      matchedCreators.reduce((sum, creator) => sum + Number(creator.conversionScore || 0), 0) /
        (matchedCreators.length * 120),
    1.6,
    3.0
  );
  const views = Math.max(Math.round(totalViewsBase * 1.18), 140000);
  const engagements = Math.round(views * (avgEngagement / 100) * 0.42);
  const conversions = Math.max(Math.round((views * ctrValue) / 130), 110);
  const brandReadyPercent = options.creatorSession?.insights?.gamification?.brandReadyPercent || 76;
  const shares = [46, 31, 23];

  await wait();

  return {
    campaignName: strategy.campaignName,
    status: "Active",
    phase: "Launch week",
    owner: "AI Campaign Coach",
    launchWindow: "This week",
    overview: `${strategy.campaignName} is live with ${matchedCreators.length} creators. AI is tracking views, clicks, and conversions.`,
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
      summary: `Best response is from ${matchedCreators[0]?.name || "the top creator"}. Ask for one more proof-led edit.`,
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
      views: formatCompact(views * ((shares[index] || 20) / 100)),
      engagement: formatCompact(engagements * ((shares[index] || 20) / 100)),
      ctr: `${(ctrValue + (index === 0 ? 0.2 : index === 1 ? 0 : -0.1)).toFixed(1)}%`,
      conversions: formatNumber(conversions * ((shares[index] || 20) / 100)),
      share: shares[index] || 20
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
      content: `${creator.bestFormats?.[0] || "Reel"} with ${creator.matchReasons?.[0]?.toLowerCase() || "clear proof"}`,
      views: formatCompact((creator.avgViews || 80000) * (index === 0 ? 1.05 : index === 1 ? 0.88 : 0.82)),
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
