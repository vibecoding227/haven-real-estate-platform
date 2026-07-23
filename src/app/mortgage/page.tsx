import type { Metadata } from "next";
import { Check, Landmark, Percent, WalletCards } from "lucide-react";
import { MortgageCalculator } from "@/components/mortgage-calculator";

export const metadata: Metadata = {
  title: "Mortgage guide",
  description:
    "Understand the fictional costs behind a European home purchase.",
};

export default function MortgagePage() {
  return (
    <>
      <section className="bg-secondary/60">
        <div className="container-haven py-20">
          <p className="eyebrow">Mortgage information</p>
          <h1 className="mt-4 max-w-4xl text-6xl leading-none">
            Plan the purchase, not just the property.
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-8">
            A clear demonstration guide to the figures buyers commonly consider.
            This content is illustrative, not financial advice.
          </p>
        </div>
      </section>
      <section className="container-haven grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Try an estimate</p>
          <h2 className="mt-3 text-4xl">
            What could monthly payments look like?
          </h2>
          <p className="text-muted-foreground mt-5 leading-7">
            Adjust the deposit, interest rate and term to explore a simple
            repayment estimate for a €1,000,000 fictional purchase.
          </p>
        </div>
        <MortgageCalculator price={1000000} />
      </section>
      <section className="container-haven grid gap-6 pb-20 md:grid-cols-3">
        {[
          [
            WalletCards,
            "Prepare your deposit",
            "Consider purchase costs alongside the deposit, including local taxes, legal fees and valuation costs.",
          ],
          [
            Percent,
            "Compare the full rate",
            "Look beyond the headline interest rate to fees, conditions and how repayments may change.",
          ],
          [
            Landmark,
            "Use qualified advice",
            "Cross-border purchases can be complex. A regulated local advisor should review real circumstances.",
          ],
        ].map(([Icon, title, text]) => {
          const ItemIcon = Icon as typeof Check;
          return (
            <article
              key={String(title)}
              className="bg-card rounded-lg border p-7"
            >
              <span className="bg-olive-light grid size-11 place-items-center rounded-full">
                <ItemIcon className="text-primary size-5" />
              </span>
              <h2 className="mt-6 text-3xl">{String(title)}</h2>
              <p className="text-muted-foreground mt-4 leading-7">
                {String(text)}
              </p>
            </article>
          );
        })}
      </section>
    </>
  );
}
