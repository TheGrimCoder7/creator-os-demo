import AppShell from "@/components/layout/AppShell";
import BrandCampaignBuilder from "@/components/brand/BrandCampaignBuilder";

export default function BrandBuilderPage() {
  return (
    <AppShell
      eyebrow="Step 2 - Brand"
      title="Set the brief. Get creators."
      subtitle="AI turns the brief into a clear match and plan."
    >
      <BrandCampaignBuilder />
    </AppShell>
  );
}
