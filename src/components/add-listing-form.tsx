"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ImagePlus } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  title: z.string().min(5, "Add a descriptive listing title."),
  city: z.string().min(2, "Enter a city."),
  price: z.number().positive("Enter a positive price."),
  propertyType: z.string().min(1, "Choose a property type."),
  bedrooms: z.number().int().min(0).max(20),
  description: z.string().min(30, "Add at least 30 characters."),
  status: z.enum(["Draft", "Available"]),
});

type ListingValues = z.infer<typeof schema>;

export function AddListingForm() {
  const { addListing } = useDemo();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [fileName, setFileName] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ListingValues>({
    resolver: zodResolver(schema),
    defaultValues: { status: "Draft", bedrooms: 2 },
  });

  async function onSubmit(values: ListingValues) {
    setPending(true);
    await new Promise((resolve) => window.setTimeout(resolve, 600));
    addListing({
      title: values.title,
      city: values.city,
      price: values.price,
      status: values.status,
    });
    router.push("/agent/listings");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="listing-title">Listing title</Label>
          <Input
            id="listing-title"
            {...register("title")}
            className="mt-2"
            aria-invalid={!!errors.title}
          />
          {errors.title && (
            <p className="text-destructive mt-1 text-sm">
              {errors.title.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="listing-city">City</Label>
          <Input
            id="listing-city"
            {...register("city")}
            className="mt-2"
            aria-invalid={!!errors.city}
          />
          {errors.city && (
            <p className="text-destructive mt-1 text-sm">
              {errors.city.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="listing-price">Price (€)</Label>
          <Input
            id="listing-price"
            type="number"
              {...register("price", { valueAsNumber: true })}
            className="mt-2"
            aria-invalid={!!errors.price}
          />
          {errors.price && (
            <p className="text-destructive mt-1 text-sm">
              {errors.price.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="listing-type">Property type</Label>
          <select
            id="listing-type"
            {...register("propertyType")}
            className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3"
          >
            <option value="">Choose</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Penthouse</option>
            <option>Villa</option>
          </select>
          {errors.propertyType && (
            <p className="text-destructive mt-1 text-sm">
              {errors.propertyType.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="listing-bedrooms">Bedrooms</Label>
          <Input
            id="listing-bedrooms"
            type="number"
              {...register("bedrooms", { valueAsNumber: true })}
            className="mt-2"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="listing-description">Description</Label>
          <Textarea
            id="listing-description"
            {...register("description")}
            className="mt-2 min-h-32"
            aria-invalid={!!errors.description}
          />
          {errors.description && (
            <p className="text-destructive mt-1 text-sm">
              {errors.description.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <Label htmlFor="listing-image">Image preview</Label>
        <label
          htmlFor="listing-image"
          className="border-input bg-secondary/40 mt-2 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center"
        >
          <ImagePlus className="text-primary size-8" />
          <span className="mt-3 text-sm font-semibold">
            {fileName || "Choose a local image"}
          </span>
          <span className="text-muted-foreground mt-1 text-xs">
            Preview only; the file is not uploaded or persisted.
          </span>
        </label>
        <input
          id="listing-image"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
        />
      </div>
      <fieldset>
        <legend className="text-sm font-medium">Initial status</legend>
        <div className="mt-3 flex gap-5">
          {(["Draft", "Available"] as const).map((status) => (
            <label key={status} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                value={status}
                {...register("status")}
                className="accent-primary"
              />
              {status}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex gap-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Creating demo listing…" : "Create demo listing"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => router.push("/agent/listings")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
