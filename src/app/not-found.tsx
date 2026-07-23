import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="paper-grid container-haven my-10 grid min-h-[62vh] place-items-center rounded-lg border text-center">
      <div className="max-w-xl px-6">
        <p className="font-heading text-primary text-8xl">404</p>
        <h1 className="mt-3 text-5xl">This address isn’t on our map.</h1>
        <p className="text-muted-foreground mt-5 text-lg leading-8">
          The page may have moved, or this fictional property is no longer part
          of the collection.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/properties">
              <Search />
              Search homes
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft />
              Return home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
