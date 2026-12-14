export function SectionTitle({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="section-title reveal">
      <div>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <span className="section-index">/ {index}</span>
    </div>
  );
}

export default SectionTitle;
