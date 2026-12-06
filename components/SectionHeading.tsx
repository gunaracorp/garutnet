export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-10 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <div className="chip mb-3">{eyebrow}</div>}
      <h2 className="text-[26px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[32px]">{title}</h2>
      {desc && <p className="mt-3 text-[15.5px] leading-relaxed text-navy-600">{desc}</p>}
    </div>
  );
}
