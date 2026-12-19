export default function SectionHeading({
  eyebrow,
  title,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="text-center">
      {eyebrow && (
        <p className={`eyebrow ${light ? "!text-gold-light" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`display mt-3 text-4xl md:text-5xl ${
          light ? "!text-ivory" : ""
        }`}
      >
        {title}
      </h2>
      <div className="gold-rule mt-7" />
    </div>
  );
}
