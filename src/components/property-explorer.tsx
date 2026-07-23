"use client";

import { FormEvent, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Filter, Grid2X2, List, Map, RotateCcw } from "lucide-react";
import { properties } from "@/data/fixtures";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PropertyCard } from "@/components/property-card";
import { PropertyMap } from "@/components/property-map";
import {
  amenityOptions,
  filterProperties,
  parseSearch,
  propertyTypeOptions,
} from "@/lib/property-search";

function FilterFields({ values }: { values: ReturnType<typeof parseSearch> }) {
  return (
    <div className="grid gap-5">
      <div>
        <Label htmlFor="filter-intent">Listing type</Label>
        <select
          id="filter-intent"
          name="intent"
          defaultValue={values.intent ?? ""}
          className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3 text-sm"
        >
          <option value="">Buy and rent</option>
          <option value="buy">Buy</option>
          <option value="rent">Rent</option>
        </select>
      </div>
      <div>
        <Label htmlFor="filter-location">Location</Label>
        <Input
          id="filter-location"
          name="location"
          defaultValue={values.location}
          placeholder="Luxembourg, Paris…"
          className="mt-2"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="filter-min-price">Minimum price</Label>
          <Input
            id="filter-min-price"
            name="minPrice"
            inputMode="numeric"
            defaultValue={values.minPrice}
            placeholder="Min"
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="filter-max-price">Maximum price</Label>
          <Input
            id="filter-max-price"
            name="maxPrice"
            inputMode="numeric"
            defaultValue={values.maxPrice}
            placeholder="Max"
            className="mt-2"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="filter-bedrooms">Bedrooms</Label>
          <select
            id="filter-bedrooms"
            name="bedrooms"
            defaultValue={values.bedrooms ?? ""}
            className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3 text-sm"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value}+
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="filter-bathrooms">Bathrooms</Label>
          <select
            id="filter-bathrooms"
            name="bathrooms"
            defaultValue={values.bathrooms ?? ""}
            className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3 text-sm"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4].map((value) => (
              <option key={value} value={value}>
                {value}+
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <Label htmlFor="filter-property-type">Property type</Label>
        <select
          id="filter-property-type"
          name="propertyType"
          defaultValue={values.propertyType ?? ""}
          className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3 text-sm"
        >
          <option value="">All types</option>
          {propertyTypeOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="filter-area">Minimum area</Label>
          <Input
            id="filter-area"
            name="minArea"
            inputMode="numeric"
            defaultValue={values.minArea}
            placeholder="m²"
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="filter-furnished">Furnished</Label>
          <select
            id="filter-furnished"
            name="furnished"
            defaultValue={values.furnished ?? ""}
            className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3 text-sm"
          >
            <option value="">Any</option>
            <option value="yes">Furnished</option>
            <option value="no">Unfurnished</option>
          </select>
        </div>
      </div>
      <fieldset>
        <legend className="text-sm font-medium">Amenities</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {amenityOptions.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="amenities"
                value={amenity}
                defaultChecked={values.amenities?.includes(amenity)}
                className="accent-primary size-4"
              />
              {amenity}
            </label>
          ))}
        </div>
      </fieldset>
      <Button type="submit" size="lg">
        Apply filters
      </Button>
    </div>
  );
}

export function PropertyExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [view, setView] = useState<"grid" | "list" | "map">("grid");
  const [visible, setVisible] = useState(6);
  const values = useMemo(
    () => parseSearch(Object.fromEntries(searchParams.entries())),
    [searchParams],
  );
  const results = useMemo(() => filterProperties(properties, values), [values]);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = new URLSearchParams();
    for (const [key, value] of data.entries()) {
      if (!value) continue;
      if (key === "amenities") continue;
      next.set(key, value.toString());
    }
    const amenities = data.getAll("amenities").map(String);
    if (amenities.length) next.set("amenities", amenities.join(","));
    setVisible(6);
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  }

  const filterContent = (
    <form key={searchParams.toString()} onSubmit={applyFilters}>
      <FilterFields values={values} />
    </form>
  );

  const active = [
    values.intent,
    values.location,
    values.minPrice && `From €${values.minPrice.toLocaleString()}`,
    values.maxPrice && `Up to €${values.maxPrice.toLocaleString()}`,
    values.bedrooms && `${values.bedrooms}+ beds`,
    values.bathrooms && `${values.bathrooms}+ baths`,
    values.propertyType,
    values.minArea && `${values.minArea}+ m²`,
    values.furnished &&
      (values.furnished === "yes" ? "Furnished" : "Unfurnished"),
    ...(values.amenities ?? []),
  ].filter(Boolean);

  return (
    <div className="container-haven py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Curated European homes</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">Find your next Haven.</h1>
          <p className="text-muted-foreground mt-3">
            {results.length} {results.length === 1 ? "home" : "homes"} matched
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Label htmlFor="result-sort" className="sr-only">
            Sort results
          </Label>
          <select
            id="result-sort"
            value={values.sort ?? "recommended"}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams.toString());
              next.set("sort", event.target.value);
              router.push(`${pathname}?${next.toString()}`, { scroll: false });
            }}
            className="border-input bg-background h-10 rounded-md border px-3 text-sm"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="area-desc">Largest first</option>
          </select>
          {(
            [
              ["grid", Grid2X2],
              ["list", List],
              ["map", Map],
            ] as const
          ).map(([mode, Icon]) => (
            <Button
              key={mode}
              type="button"
              variant={view === mode ? "default" : "outline"}
              size="icon"
              onClick={() => setView(mode)}
              aria-label={`${mode} view`}
              aria-pressed={view === mode}
            >
              <Icon />
            </Button>
          ))}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <Filter />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[92vw] overflow-y-auto p-6 sm:max-w-md"
            >
              <SheetHeader className="text-left">
                <SheetTitle>Refine your search</SheetTitle>
                <SheetDescription>
                  Results update when you apply filters.
                </SheetDescription>
              </SheetHeader>
              <div className="mt-7">{filterContent}</div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {active.length > 0 && (
        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          aria-label="Active filters"
        >
          {active.map((item) => (
            <span
              key={String(item)}
              className="bg-secondary rounded-full px-3 py-1.5 text-xs font-medium"
            >
              {item}
            </span>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => router.push(pathname)}
          >
            <RotateCcw />
            Clear all
          </Button>
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="bg-card sticky top-26 rounded-lg border p-5">
            <h2 className="mb-6 font-sans text-lg font-semibold">
              Refine your search
            </h2>
            {filterContent}
          </div>
        </aside>
        <div>
          {results.length === 0 ? (
            <div className="bg-card grid min-h-96 place-items-center rounded-lg border p-8 text-center">
              <div>
                <p className="eyebrow">No exact matches</p>
                <h2 className="mt-3 text-4xl">Try a broader search.</h2>
                <p className="text-muted-foreground mx-auto mt-4 max-w-md">
                  Remove a filter or explore all homes. New fictional listings
                  are added to the demo regularly.
                </p>
                <Button className="mt-7" onClick={() => router.push(pathname)}>
                  Clear filters
                </Button>
              </div>
            </div>
          ) : view === "map" ? (
            <PropertyMap properties={results} />
          ) : (
            <>
              <div
                className={
                  view === "list"
                    ? "grid gap-10 xl:grid-cols-2"
                    : "grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3"
                }
              >
                {results.slice(0, visible).map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    priority={index < 3}
                  />
                ))}
              </div>
              {visible < results.length && (
                <div className="mt-12 text-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisible((current) => current + 6)}
                  >
                    Load more homes
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
