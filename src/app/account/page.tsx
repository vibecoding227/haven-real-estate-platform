import { AccountOverview } from "@/components/account-overview";
import { getAccountOverview } from "@/lib/customer-data";

export default async function AccountPage() {
  const data = await getAccountOverview();
  const firstName = data.profile.full_name.split(/\s+/)[0] || "there";
  return (
    <>
      <p className="eyebrow">Your Haven</p>
      <h1 className="mt-3 text-5xl">Welcome back, {firstName}.</h1>
      <p className="text-muted-foreground mt-4">
        A focused overview of your private property journey.
      </p>
      <div className="mt-10">
        <AccountOverview {...data} />
      </div>
    </>
  );
}
