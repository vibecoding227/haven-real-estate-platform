"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/fixtures";
import { formatPrice } from "@/lib/format";

export function AgentListings() {
  const { listingStatuses, setListingStatus, localListings, hydrated } =
    useDemo();
  const ownListings = properties
    .filter((property) => property.agentId === "agent-elise")
    .slice(0, 5);
  if (!hydrated) return <div className="min-h-64" />;
  return (
    <div>
      <div className="mb-6 flex justify-end">
        <Button asChild>
          <Link href="/agent/listings/new">
            <Plus />
            Add property
          </Link>
        </Button>
      </div>
      <div className="bg-card overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-secondary/60">
            <tr>
              <th className="p-4">Property</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4">Interest</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {ownListings.map((property, index) => {
              const status = listingStatuses[property.id] ?? property.status;
              return (
                <tr key={property.id} className="border-t">
                  <td className="p-4">
                    <p className="font-semibold">{property.title}</p>
                    <p className="text-muted-foreground text-xs">
                      {property.city}
                    </p>
                  </td>
                  <td className="p-4">
                    {formatPrice(property.price, property.intent)}
                  </td>
                  <td className="p-4">
                    <span className="bg-secondary rounded-full px-2.5 py-1 text-xs">
                      {status}
                    </span>
                  </td>
                  <td className="p-4">{42 + index * 17} views</td>
                  <td className="p-4">
                    <select
                      value={status}
                      onChange={(event) =>
                        setListingStatus(property.id, event.target.value)
                      }
                      className="border-input bg-background h-9 rounded border px-2"
                    >
                      <option>Available</option>
                      <option>Reserved</option>
                      <option>Paused</option>
                    </select>
                  </td>
                </tr>
              );
            })}
            {localListings.map((listing) => (
              <tr key={listing.id} className="border-t">
                <td className="p-4">
                  <p className="font-semibold">{listing.title}</p>
                  <p className="text-muted-foreground text-xs">
                    {listing.city} · Browser-local draft
                  </p>
                </td>
                <td className="p-4">€{listing.price.toLocaleString()}</td>
                <td className="p-4">
                  <span className="bg-olive-light rounded-full px-2.5 py-1 text-xs">
                    {listing.status}
                  </span>
                </td>
                <td className="p-4">New</td>
                <td className="p-4">Local demo</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
