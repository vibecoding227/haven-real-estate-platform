"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { monthlyMortgage } from "@/lib/format";

export function MortgageCalculator({ price }: { price: number }) {
  const [deposit, setDeposit] = useState(20);
  const [rate, setRate] = useState(3.75);
  const [years, setYears] = useState(25);
  const estimate = useMemo(() => {
    const financedPrice = price * ((100 - deposit) / 80);
    return monthlyMortgage(financedPrice, rate, years);
  }, [deposit, price, rate, years]);

  return (
    <div className="bg-secondary/55 rounded-lg border p-6 sm:p-8">
      <p className="eyebrow">Illustrative mortgage</p>
      <p className="font-heading mt-3 text-4xl">
        €{estimate.toLocaleString("en-GB")}
        <span className="font-sans text-base font-normal"> / month</span>
      </p>
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="mortgage-deposit">Deposit (%)</Label>
          <Input
            id="mortgage-deposit"
            type="number"
            min="5"
            max="80"
            value={deposit}
            onChange={(event) => setDeposit(Number(event.target.value))}
            className="bg-background mt-2"
          />
        </div>
        <div>
          <Label htmlFor="mortgage-rate">Interest rate (%)</Label>
          <Input
            id="mortgage-rate"
            type="number"
            min="0.1"
            max="15"
            step="0.05"
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
            className="bg-background mt-2"
          />
        </div>
        <div>
          <Label htmlFor="mortgage-years">Term (years)</Label>
          <Input
            id="mortgage-years"
            type="number"
            min="5"
            max="40"
            value={years}
            onChange={(event) => setYears(Number(event.target.value))}
            className="bg-background mt-2"
          />
        </div>
      </div>
      <p className="text-muted-foreground mt-5 text-xs leading-5">
        Illustration assumes a standard repayment mortgage. It is not financial
        advice and excludes taxes, fees and insurance.
      </p>
    </div>
  );
}
