"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container-haven grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="eyebrow">A temporary pause</p>
        <h1 className="mt-4 text-5xl">Something went wrong.</h1>
        <p className="text-muted-foreground mx-auto mt-5 max-w-lg">
          Haven could not prepare this page. Your saved demo data remains safe
          in this browser.
        </p>
        <Button className="mt-8" onClick={reset}>
          Try again
        </Button>
      </div>
    </section>
  );
}
