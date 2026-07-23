import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-haven py-16" aria-label="Loading page">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="mt-5 h-16 max-w-2xl" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[4/3] w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}
