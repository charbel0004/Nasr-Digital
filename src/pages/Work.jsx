import { Link } from "react-router-dom";
import { projects } from "../data/projects.js";

export function WorkPreview() {
  return (
    <section className="wrap section">
      <div className="work-preview">
        <div>
          <h2>Software built for everyday work.</h2>
          <p>See what Charbel Nasr has built, from self-service portals and application workflows to payment requests and support tools.</p>
        </div>
        <Link className="secondary" to="/work">View selected work <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}

export default function Work() {
  return (
    <>
      <section className="wrap page-intro">
        <h1>Selected development work.</h1>
        <p>Take a closer look at the applications Charbel Nasr built and the tasks each one helps users complete.</p>
      </section>
      <section className="wrap section" aria-label="Selected projects">
        <div className="work-grid">
          {projects.map(({ area, title, contribution, outcome }) => (
            <article key={title} className="work-card">
              <p className="work-label">{area}</p>
              <h2>{title}</h2>
              <p>{contribution}</p>
              <p className="work-outcome">{outcome}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <div className="cta">
          <div><h2>Have a similar workflow in mind?</h2><p>Tell us how it works today and what you want to improve.</p></div>
          <Link className="button" to="/quote?service=software">Start your project brief <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
