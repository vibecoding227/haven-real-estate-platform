import { Info } from "lucide-react";

export function DemoBanner({ area }: { area: string }) {
  return (
    <div className="border-primary/20 bg-olive-light/60 flex gap-3 rounded-lg border p-4 text-sm">
      <Info className="text-primary mt-0.5 size-5 shrink-0" />
      <p>
        <strong>{area} demonstration.</strong> Actions are stored only in this
        browser and are not connected to a real account or property service.
      </p>
    </div>
  );
}
