import Link from "next/link";

const columns = [
  {
    title: "Discover",
    links: [
      ["/buy", "Homes to buy"],
      ["/rent", "Homes to rent"],
      ["/neighbourhoods", "Neighbourhood guides"],
      ["/agents", "Meet our advisors"],
    ],
  },
  {
    title: "Haven",
    links: [
      ["/about", "About"],
      ["/mortgage", "Mortgage guide"],
      ["/contact", "Contact"],
      ["/agent", "Agent demo"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container-haven grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-heading text-4xl">
            Haven.
          </Link>
          <p className="text-background/70 mt-5 max-w-sm leading-7">
            A refined portfolio demonstration for discovering exceptional
            fictional homes across Europe.
          </p>
          <p className="text-background/50 mt-6 text-xs">
            Portfolio demonstration — no listings or enquiries are real.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase">
              {column.title}
            </h2>
            <ul className="mt-5 space-y-3">
              {column.links.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-background/15 border-t">
        <div className="container-haven text-background/55 flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Haven portfolio concept.</span>
          <span>All addresses, listings and market data are fictional.</span>
        </div>
      </div>
    </footer>
  );
}
