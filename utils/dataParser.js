const PARSER_SIGNALS = {
  Beauty: {
    audience: "Gen Z shoppers",
    ageGroup: "18-24",
    ageShare: 42,
    women: 81,
    buyingPower: "High",
    interests: ["skincare", "product reviews", "budget beauty"],
    activeHours: ["10 PM", "9 PM", "11 AM"],
    contentTypes: ["Reels", "Stories", "Before/after"],
    bestPerformer: "Proof-led product reviews",
    engagementPattern: "Routine reels and quick reviews drive the highest saves.",
    baseEngagement: 6.8
  },
  Fitness: {
    audience: "Wellness-focused women",
    ageGroup: "21-30",
    ageShare: 39,
    women: 68,
    buyingPower: "Medium-High",
    interests: ["fat loss", "protein", "home workouts"],
    activeHours: ["10 PM", "7 AM", "8 PM"],
    contentTypes: ["Reels", "Stories", "Short challenges"],
    bestPerformer: "Fast transformation challenges",
    engagementPattern: "Challenge reels and supplement proof hold attention longest.",
    baseEngagement: 7.1
  },
  Tech: {
    audience: "Founders and freelancers",
    ageGroup: "24-34",
    ageShare: 37,
    women: 39,
    buyingPower: "High",
    interests: ["AI tools", "automation", "productivity"],
    activeHours: ["1 PM", "9 AM", "8 PM"],
    contentTypes: ["LinkedIn posts", "Reels", "YouTube Shorts"],
    bestPerformer: "Outcome-led tool demos",
    engagementPattern: "Short demos and before-after workflows drive strong clicks.",
    baseEngagement: 5.9
  },
  Food: {
    audience: "Young families",
    ageGroup: "25-34",
    ageShare: 35,
    women: 73,
    buyingPower: "Medium",
    interests: ["quick meals", "family recipes", "kitchen tools"],
    activeHours: ["6 PM", "1 PM", "9 PM"],
    contentTypes: ["Reels", "Stories", "Recipe carousels"],
    bestPerformer: "Fast recipe tutorials",
    engagementPattern: "Simple recipes and kitchen reviews earn the most shares.",
    baseEngagement: 6.4
  },
  Lifestyle: {
    audience: "Wellness-focused women",
    ageGroup: "22-32",
    ageShare: 41,
    women: 77,
    buyingPower: "Medium-High",
    interests: ["self-care", "home", "daily rituals"],
    activeHours: ["8 PM", "10 PM", "8 AM"],
    contentTypes: ["Reels", "Stories", "Carousel"],
    bestPerformer: "Routine-led product storytelling",
    engagementPattern: "Routine content and soft-sell stories convert best.",
    baseEngagement: 6.2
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
  sample: 3,
  upload: 4,
  demo: 5
};

const GOAL_BONUS = {
  "Grow audience": 2,
  "Get brand deals": 6,
  "Sell a product": 7,
  "Boost engagement": 4
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const toNumber = (value) => {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const toPercentNumber = (value, fallback = 0) => {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : fallback;
};

const hashString = (value) =>
  String(value || "")
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);

const rotate = (items, offset = 0) =>
  items.map((_, index) => items[(index + offset) % items.length]);

const normalizeNiche = (value) => {
  if (value === "SaaS") {
    return "Tech";
  }

  return PARSER_SIGNALS[value] ? value : "Lifestyle";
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

export function parseInstagramData(input = {}) {
  const niche = normalizeNiche(input.niche);
  const signal = PARSER_SIGNALS[niche] || PARSER_SIGNALS.Lifestyle;
  const city = input.city || input.location || signal.activeCity || "Indore";
  const source = SOURCE_BONUS[input.analyticsSource] ? input.analyticsSource : "manual";
  const followers = Math.max(1200, toNumber(input.followers) || 18000);
  const engagementRate = toPercentNumber(
    input.engagement,
    clamp(signal.baseEngagement + followers / 100000, 4.8, 8.8)
  );
  const seed = hashString(
    `${niche}|${city}|${input.uploadName || input.name || ""}|${followers}|${engagementRate}|${source}`
  );
  const hourOffset = seed % signal.activeHours.length;
  const typeOffset = seed % signal.contentTypes.length;
  const activeHours = rotate(signal.activeHours, hourOffset);
  const contentMix = rotate(signal.contentTypes, typeOffset);
  const ageShare = clamp(signal.ageShare + (seed % 5) - 2 + Math.round(engagementRate / 2), 30, 49);
  const women = clamp(signal.women + (seed % 5) - 2, 14, 86);
  const men = 100 - women;
  const topCities = [city, ...(CITY_CLUSTER[city] || [])].filter(Boolean).slice(0, 3);
  const purchaseIntentScore = clamp(
    61 +
      Math.round(followers / 14000) +
      Math.round(engagementRate * 2) +
      SOURCE_BONUS[source] +
      (GOAL_BONUS[input.goal] || 0),
    58,
    96
  );
  const audienceQualityScore = clamp(
    64 + Math.round(followers / 18000) + Math.round(engagementRate * 2.1) + SOURCE_BONUS[source],
    60,
    97
  );
  const confidenceScore = clamp(86 + SOURCE_BONUS[source] + Math.round(engagementRate / 2), 84, 97);
  const dataPointsAnalyzed = 12482 + (seed % 1400) + Math.round(followers / 4);
  const savesRate = clamp(engagementRate * 0.42, 2.1, 5.4);
  const shareRate = clamp(engagementRate * 0.28, 1.4, 3.9);
  const hookRetention = clamp(31 + Math.round(engagementRate * 1.9) + (seed % 7), 36, 58);
  const genderLabel = women >= men ? `${women}% women` : `${men}% men`;
  const primaryAudience = `${signal.audience} from ${getTierLabel(city)} cities`;
  const wowMoment =
    audienceQualityScore >= 91
      ? "Top 5% audience quality detected"
      : purchaseIntentScore >= 88
        ? "High earning potential unlocked"
        : "Strong monetization signals found";

  return {
    source,
    niche,
    city,
    followers,
    confidenceScore,
    dataPointsAnalyzed,
    audience: {
      ageGroup: signal.ageGroup,
      ageShare,
      genderLabel,
      genderSplit: {
        women,
        men
      },
      topCities,
      activeTime: activeHours[0],
      activeHours,
      contentType: contentMix[0],
      contentMix,
      interests: signal.interests,
      buyingPower: signal.buyingPower,
      purchaseIntentScore,
      audienceQualityScore,
      engagementPattern: signal.engagementPattern,
      primaryAudience,
      wowMoment
    },
    behavior: {
      engagementRate: Number(engagementRate.toFixed(1)),
      savesRate: Number(savesRate.toFixed(1)),
      shareRate: Number(shareRate.toFixed(1)),
      hookRetention
    },
    summary: {
      bestPerformer: signal.bestPerformer,
      bestTime: activeHours[0],
      bestContentType: contentMix[0],
      audienceHeadline: `${signal.audience} respond best to ${contentMix[0].toLowerCase()} content.`
    }
  };
}
