"use client";

import Link from "next/link";
import { Heart, Menu, Scale, UserRound } from "lucide-react";
import { useCustomer } from "@/components/customer-provider";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { publicNavigation } from "@/lib/site";

export function SiteHeader() {
  const { saved, hydrated } = useCustomer();
  const { compared } = useDemo();

  return (
    <header className="border-border/80 bg-background/95 sticky top-0 z-50 border-b backdrop-blur">
      <div className="container-haven flex h-18 items-center justify-between gap-5">
        <Link
          href="/"
          className="font-heading text-3xl tracking-tight"
          aria-label="Haven home"
        >
          Haven<span className="text-primary">.</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {publicNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-primary text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-1 sm:flex">
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="relative"
            aria-label="Saved properties"
          >
            <Link href="/saved">
              <Heart />
              {hydrated && saved.length > 0 && (
                <span className="bg-primary text-primary-foreground absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full text-[10px]">
                  {saved.length}
                </span>
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="relative"
            aria-label="Compare properties"
          >
            <Link href="/compare">
              <Scale />
              {hydrated && compared.length > 0 && (
                <span className="bg-primary text-primary-foreground absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full text-[10px]">
                  {compared.length}
                </span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/account">
              <UserRound />
              Account
            </Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88vw] max-w-sm p-6">
            <SheetHeader className="text-left">
              <SheetTitle className="font-heading text-3xl">Haven.</SheetTitle>
              <SheetDescription>
                Exceptional fictional homes across Europe.
              </SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="mt-8 grid gap-1">
              {[
                ...publicNavigation,
                { href: "/saved", label: "Saved homes" },
                { href: "/compare", label: "Compare" },
                { href: "/account", label: "Account" },
              ].map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="border-border py-4 text-lg font-medium not-last:border-b"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
