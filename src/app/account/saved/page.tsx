import { SavedProperties } from "@/components/saved-properties";

export default function AccountSavedPage() {
  return (
    <>
      <p className="eyebrow">Your shortlist</p>
      <h1 className="mt-3 text-5xl">Saved homes</h1>
      <p className="text-muted-foreground mt-4">
        Stored in this browser and shared with the public saved-homes view.
      </p>
      <div className="mt-10">
        <SavedProperties />
      </div>
    </>
  );
}
