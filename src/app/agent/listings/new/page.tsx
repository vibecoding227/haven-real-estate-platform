import { AddListingForm } from "@/components/add-listing-form";

export default function NewListingPage() {
  return (
    <>
      <p className="eyebrow">New listing</p>
      <h1 className="mt-3 text-5xl">Add a property</h1>
      <p className="text-muted-foreground mt-4 max-w-2xl">
        Create a browser-local demonstration listing. Image selections are
        preview labels only and are not uploaded.
      </p>
      <div className="bg-card mt-8 rounded-lg border p-6 sm:p-8">
        <AddListingForm />
      </div>
    </>
  );
}
