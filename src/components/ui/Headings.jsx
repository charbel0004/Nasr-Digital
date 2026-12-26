export function SectionHeading({ label, title, children, action }) {
  return (
    <div className="section-heading">
      <div>
        {label && <p className="eyebrow">{label}</p>}
        <h2>{title}</h2>
        {children && <p className="section-description">{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageIntro({ label, title, children }) {
  return (
    <section className="dark page-intro">
      <div className="wrap">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="intro-copy">{children}</p>
      </div>
    </section>
  );
}
