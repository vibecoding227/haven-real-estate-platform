"use client";

import { Heart, Scale } from "lucide-react";
import { useCustomer } from "@/components/customer-provider";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PropertyActions({
  id,
  compact = false,
  className,
}: {
  id: string;
  compact?: boolean;
  className?: string;
}) {
  const { saved, toggleSaved, hydrated } = useCustomer();
  const { compared, toggleCompared } = useDemo();
  const isSaved = hydrated && saved.includes(id);
  const isCompared = hydrated && compared.includes(id);

  return (
    <div className={cn("flex gap-2", className)}>
      <Button
        type="button"
        variant={isSaved ? "default" : "secondary"}
        size={compact ? "icon" : "default"}
        onClick={() => void toggleSaved(id)}
        aria-pressed={isSaved}
        aria-label={isSaved ? "Remove from saved homes" : "Save this home"}
      >
        <Heart className={isSaved ? "fill-current" : ""} />
        {!compact && (isSaved ? "Saved" : "Save")}
      </Button>
      <Button
        type="button"
        variant={isCompared ? "default" : "outline"}
        size={compact ? "icon" : "default"}
        onClick={() => toggleCompared(id)}
        aria-pressed={isCompared}
        aria-label={isCompared ? "Remove from comparison" : "Add to comparison"}
      >
        <Scale />
        {!compact && (isCompared ? "Added" : "Compare")}
      </Button>
    </div>
  );
}
