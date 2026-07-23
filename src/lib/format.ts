export function formatPrice(price: number, intent: "buy" | "rent") {
  const value = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
  return intent === "rent" ? `${value} / month` : value;
}

export function monthlyMortgage(price: number, rate = 3.75, years = 25) {
  const principal = price * 0.8;
  const monthlyRate = rate / 100 / 12;
  const payments = years * 12;
  return Math.round(
    (principal * monthlyRate * (1 + monthlyRate) ** payments) /
      ((1 + monthlyRate) ** payments - 1),
  );
}

export function pricePerSquareMetre(price: number, area: number) {
  return Math.round(price / area);
}
