import { AccountOverview } from "@/components/account-overview";

export default function AccountPage() {
  return (
    <>
      <p className="eyebrow">Your Haven</p>
      <h1 className="mt-3 text-5xl">Good afternoon, Alex.</h1>
      <p className="text-muted-foreground mt-4">
        A focused overview of your browser-local property journey.
      </p>
      <div className="mt-10">
        <AccountOverview />
      </div>
    </>
  );
}
