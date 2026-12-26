import { Link, useSearchParams } from "react-router-dom";
import { services } from "../data/services.js";
import { legacyGoals, solutions } from "../data/solutions.js";
import { PageIntro } from "../components/ui/Headings.jsx";
import { QuoteLink, WhatsAppLink } from "../components/ui/Actions.jsx";
import Icon from "../components/ui/Icon.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";

export default function Solutions() {
  const [search] = useSearchParams();
  const goal = search.get("goal");
  const selected = solutions.find(({ id }) => id === goal || id === legacyGoals[goal]);
  const ordered = selected ? [selected, ...solutions.filter((item) => item !== selected)] : solutions;

  return (
    <>
      <PageIntro label="Solutions" title="Start with what you want to improve.">
        Explore ways to solve common business problems, from disconnected stock records to time-consuming approvals.
      </PageIntro>
      <section className="wrap section solution-list" aria-label="Business scenarios">
        <nav className="jump-links" aria-label="Business scenario sections">
          {ordered.map(({ id, title }) => <Link key={id} to={`/solutions#${id}`}>{title}</Link>)}
        </nav>
        {ordered.map((scenario) => (
          <article className="solution-row" id={scenario.id} key={scenario.id}>
            <div>
              <span className="icon-tile"><Icon name={scenario.services[0]} size={23} /></span>
              <h2>{scenario.title}</h2>
              <h3>Common challenge</h3><p>{scenario.challenge}</p>
            </div>
            <div>
              <h3>How we can help</h3><p>{scenario.recommendation}</p>
              <ul className="check-list">
                {scenario.capabilities.map((item) => <li key={item}><Icon name="check" size={16} />{item}</li>)}
              </ul>
              <ul className="capability-tags">
                {scenario.services.map((id) => (
                  <li key={id}><Link to={`/services/${id}`}>{services.find((service) => service.id === id).name}</Link></li>
                ))}
              </ul>
              <div className="actions">
                <QuoteLink service={scenario.services[0]} aria-label={`Discuss this solution: ${scenario.title}`}>Discuss this solution</QuoteLink>
                <WhatsAppLink topic={scenario.topic} />
              </div>
            </div>
          </article>
        ))}
      </section>
      <ProjectPrompt />
    </>
  );
}
