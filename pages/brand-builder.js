import AppShell from "@/components/layout/AppShell";
import BrandCampaignBuilder from "@/components/brand/BrandCampaignBuilder";

export default function BrandBuilderPage() {
  return (
    <AppShell
      eyebrow="Step 2 - Brand Campaign Builder"
      title="Turn a brand brief into a creator-ready campaign strategy."
      subtitle="This screen is optimized for a quick founder or investor walkthrough: input a campaign goal, set the budget, define the audience, and show how Creator OS returns strategy, matched creators, deliverables, and timeline."
    >
      <BrandCampaignBuilder />
    </AppShell>
  );
}
