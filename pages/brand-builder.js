import AppShell from "@/components/layout/AppShell";
import BrandCampaignBuilder from "@/components/brand/BrandCampaignBuilder";

export default function BrandBuilderPage() {
  return (
    <AppShell
      eyebrow="Step 2 - Brand"
      title="Tell AI your campaign goal."
      subtitle="AI turns the brief into strategy, creator matches, deliverables, and expected results."
    >
      <BrandCampaignBuilder />
    </AppShell>
  );
}
