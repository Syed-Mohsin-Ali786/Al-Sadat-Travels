interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({ title, subtitle, centered = true, light = false }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold ${
          light ? "text-white" : "text-stone-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg max-w-2xl ${
            centered ? "mx-auto" : ""
          } ${light ? "text-stone-300" : "text-stone-500"}`}
        >
          {subtitle}
        </p>
      )}
      <div className={`mt-6 flex ${centered ? "justify-center" : ""}`}>
        <div className="w-16 h-0.5 bg-earth-400" />
      </div>
    </div>
  );
}
