interface SectionTitleProps {
  badge?: string;

  title: string;

  description?: string;

  align?: "left" | "center";
}

export default function SectionTitle({
  badge,
  title,
  description,
  align = "left",
}: Readonly<SectionTitleProps>) {
  const isCenter = align === "center";

  return (
    <div className={`space-y-4 ${isCenter ? "text-center" : ""}`}>
      {badge && (
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
          {badge}
        </span>
      )}

      <h2 className="text-5xl lg:text-6xl">{title}</h2>

      {description && (
        <p className="max-w-2xl text-lg leading-8 text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}
