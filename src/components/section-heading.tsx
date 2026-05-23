import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-3xl flex-col gap-7",
        align === "center" ? "items-center text-center" : "items-start"
      )}
    >
      <p className="x-label-wide text-stone-300/70">
        {eyebrow}
      </p>
      <h2 className="x-section-title text-balance text-white">
        {title}
      </h2>
      <p className="x-body-lg max-w-2xl text-pretty">
        {description}
      </p>
    </div>
  );
}
