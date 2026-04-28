import AppShell from "@/components/layout/AppShell";
import CampaignWorkspaceView from "@/components/workspace/CampaignWorkspaceView";

export default function WorkspacePage() {
  return (
    <AppShell
      eyebrow="Step 3 - Workspace"
      title="Track tasks. Track results."
      subtitle="Everything stays in one calm live view."
    >
      <CampaignWorkspaceView />
    </AppShell>
  );
}
