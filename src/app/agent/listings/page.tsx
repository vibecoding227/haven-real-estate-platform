import { AgentListings } from "@/components/agent-listings";

export default function AgentListingsPage() {
  return (
    <>
      <p className="eyebrow">Portfolio</p>
      <h1 className="mt-3 text-5xl">Property listings</h1>
      <p className="text-muted-foreground mt-4">
        Manage fictional listing status and browser-local drafts.
      </p>
      <div className="mt-8">
        <AgentListings />
      </div>
    </>
  );
}
