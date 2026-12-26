import Breadcrumbs from "./Breadcrumbs.jsx";

export default function PageHero({
  eyebrow = "TECH FOR WHAT’S NEXT",
  title,
  description,
  crumbs = [],
  compact = false,
}) {
  return (
    <section className={`page-hero ${compact ? "page-hero--compact" : ""}`}>
      <div className="wrap">
        <Breadcrumbs items={crumbs.length ? crumbs : [{ label: title }]} />
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </div>
    </section>
  );
}
