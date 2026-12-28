import { Link, Navigate, useLocation, useParams, useSearchParams } from "react-router-dom";
import { services } from "../data/services.js";
import { legacyGoals, solutions } from "../data/solutions.js";
import { PageIntro } from "../components/ui/Headings.jsx";
import { QuoteLink, TextLink, WhatsAppLink } from "../components/ui/Actions.jsx";
import Icon from "../components/ui/Icon.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";
import NotFound from "./NotFound.jsx";

export default function Solutions() {
  const { hash } = useLocation();
  const [search] = useSearchParams();
  const goal = search.get("goal");
  const linked = solutions.find(({ id }) => hash === `#${id}`)
    ?? solutions.find(({ id }) => id === goal || id === legacyGoals[goal]);
  if (linked) return <Navigate replace to={`/solutions/${linked.id}`} />;

  return (
    <>
      <PageIntro label="Solutions" title="Start with what you want to improve.">
        Explore ways to solve common business problems, from disconnected stock records to time-consuming approvals.
      </PageIntro>
      <section className="wrap section" aria-label="Business scenarios">
        <div className="catalog-grid">
          {solutions.map((scenario) => (
            <article className="glass-panel catalog-card" key={scenario.id}>
              <span className="icon-tile"><Icon name={scenario.services[0]} size={23} /></span>
              <h2>{scenario.title}</h2>
              <p>{scenario.challenge}</p>
              <TextLink to={`/solutions/${scenario.id}`} label={`Explore solution: ${scenario.title}`}>Explore solution</TextLink>
            </article>
          ))}
        </div>
      </section>
      <ProjectPrompt />
    </>
  );
}

export function SolutionDetail() {
  const { solutionId } = useParams();
  const scenario = solutions.find(({ id }) => id === solutionId);
  if (!scenario) return <NotFound />;

  return (
    <>
      <PageIntro label="Solutions" title={scenario.title}>{scenario.challenge}</PageIntro>
      <section className="wrap section detail-layout">
        <TextLink to="/solutions">All solutions</TextLink>
        <div className="solution-overview glass-panel">
          <div>
            <span className="icon-tile"><Icon name={scenario.services[0]} size={23} /></span>
            <h2>How we can help</h2>
            <p>{scenario.recommendation}</p>
            <div className="actions">
              <QuoteLink service={scenario.services[0]}>Discuss this solution</QuoteLink>
              <WhatsAppLink topic={scenario.topic} />
            </div>
          </div>
          <div className="solution-capabilities">
            <h3>What this can include</h3>
            <ul className="check-list">
              {scenario.capabilities.map((item) => <li key={item}><Icon name="check" size={16} />{item}</li>)}
            </ul>
            <h3>Related services</h3>
            <ul className="capability-tags">
              {scenario.services.map((id) => (
                <li key={id}><Link to={`/services/${id}`}>{services.find((service) => service.id === id).name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
