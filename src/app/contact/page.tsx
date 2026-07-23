import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the fictional Haven property team.",
};

export default function ContactPage() {
  return (
    <div className="container-haven grid gap-14 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="eyebrow">Contact Haven</p>
        <h1 className="mt-4 text-6xl leading-none">
          Let’s start with what you’re looking for.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-lg text-lg leading-8">
          Ask a question about a fictional home, the demonstration experience or
          the product design behind Haven.
        </p>
        <dl className="mt-10 space-y-5 text-sm">
          <div className="flex items-center gap-3">
            <Mail className="text-primary size-5" />
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd>hello@haven-demo.eu</dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-primary size-5" />
            <div>
              <dt className="text-muted-foreground">Telephone</dt>
              <dd>+352 20 88 14 00</dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-primary size-5" />
            <div>
              <dt className="text-muted-foreground">Fictional studio</dt>
              <dd>Luxembourg City</dd>
            </div>
          </div>
        </dl>
      </div>
      <div className="bg-card rounded-lg border p-7 sm:p-10">
        <h2 className="text-4xl">Send a demonstration message</h2>
        <p className="text-muted-foreground mt-3">
          Fields are validated locally. Nothing is transmitted.
        </p>
        <div className="mt-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
