"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import type { PropertyImage } from "@/domain/types";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function PropertyGallery({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const gallery = [...images, ...images].slice(0, 4);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.8fr]">
        <button
          type="button"
          onClick={() => {
            setActive(0);
            setOpen(true);
          }}
          className="group bg-muted relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-[600px]"
          aria-label={`Expand ${title} gallery`}
        >
          <Image
            src={gallery[0].src}
            alt={gallery[0].alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="bg-background absolute right-4 bottom-4 flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold shadow">
            <Expand className="size-4" /> View gallery
          </span>
        </button>
        <div className="hidden grid-rows-2 gap-3 sm:grid">
          {gallery.slice(1, 3).map((image, index) => (
            <button
              type="button"
              key={`${image.src}-${index}`}
              onClick={() => {
                setActive(index + 1);
                setOpen(true);
              }}
              className="bg-muted relative min-h-0 overflow-hidden rounded-lg"
              aria-label={`Open gallery image ${index + 2}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="35vw"
                className="object-cover transition duration-500 hover:scale-[1.025]"
              />
            </button>
          ))}
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="h-[94vh] max-w-[96vw] border-0 bg-black p-0 text-white sm:max-w-[96vw]"
        >
          <DialogTitle className="sr-only">
            {title} expanded gallery
          </DialogTitle>
          <DialogDescription className="sr-only">
            Browse large property images. Use the thumbnail buttons to select an
            image.
          </DialogDescription>
          <div className="relative h-full">
            <Image
              src={gallery[active].src}
              alt={gallery[active].alt}
              fill
              sizes="96vw"
              className="object-contain p-5 sm:p-10"
            />
            <DialogClose asChild>
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-4 right-4"
                aria-label="Close expanded gallery"
              >
                <X />
              </Button>
            </DialogClose>
            <div className="absolute right-4 bottom-4 left-4 flex justify-center gap-2">
              {gallery.map((image, index) => (
                <button
                  key={`${image.src}-thumb-${index}`}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`relative h-16 w-20 overflow-hidden rounded border-2 ${
                    active === index
                      ? "border-white"
                      : "border-transparent opacity-65"
                  }`}
                  aria-label={`Show gallery image ${index + 1}`}
                  aria-pressed={active === index}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
