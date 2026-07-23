"use client";

import { useEffect } from "react";
import { useDemo } from "@/components/demo-provider";

export function RecentTracker({ id }: { id: string }) {
  const { addRecent } = useDemo();
  useEffect(() => {
    addRecent(id);
  }, [addRecent, id]);
  return null;
}
