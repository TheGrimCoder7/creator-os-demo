import AppShell from "@/components/layout/AppShell";
import CampaignWorkspaceView from "@/components/workspace/CampaignWorkspaceView";

export default function WorkspacePage() {
  return (
    <AppShell
      eyebrow="Step 3 - Campaign Workspace"
      title="Visualize execution, creators, and performance in one live workspace."
      subtitle="The final demo screen makes Creator OS feel operationally complete: creators are assigned, tasks are moving, statuses update, and analytics prove momentum without needing a real backend."
    >
      <CampaignWorkspaceView />
    </AppShell>
  );
}
