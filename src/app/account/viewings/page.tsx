import { ViewingList } from "@/components/viewing-list";
import { getViewingRequests } from "@/lib/customer-data";

export default async function AccountViewingsPage() {
  const viewings = await getViewingRequests();
  return (
    <>
      <p className="eyebrow">Your diary</p>
      <h1 className="mt-3 text-5xl">Viewing requests</h1>
      <p className="text-muted-foreground mt-4">
        Private viewing requests created from property pages appear here.
      </p>
      <div className="mt-10">
        <ViewingList viewings={viewings} />
      </div>
    </>
  );
}
