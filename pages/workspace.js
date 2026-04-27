import AppShell from "@/components/layout/AppShell";
import CampaignWorkspaceView from "@/components/workspace/CampaignWorkspaceView";

export default function WorkspacePage() {
  return (
    <AppShell
      eyebrow="Step 3 - Workspace"
      title="See the campaign move in real time."
      subtitle="Tasks, rewards, creators, and analytics stay connected in one calm execution view."
    >
      <CampaignWorkspaceView />
    </AppShell>
  );
}
