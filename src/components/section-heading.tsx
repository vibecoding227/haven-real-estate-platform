import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground mt-5 text-lg leading-8">
          {description}
        </p>
      )}
    </div>
  );
}
