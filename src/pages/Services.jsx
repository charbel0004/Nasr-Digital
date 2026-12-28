import { Navigate, useLocation, useParams } from "react-router-dom";
import { services } from "../data/services.js";
import { projects } from "../data/projects.js";
import { QuoteLink, TextLink, WhatsAppLink } from "../components/ui/Actions.jsx";
import { PageIntro } from "../components/ui/Headings.jsx";
import Icon from "../components/ui/Icon.jsx";
import { InterfaceMockup } from "../components/ui/Mockups.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";
import ServiceCards from "../components/sections/ServiceCards.jsx";
import NotFound from "./NotFound.jsx";

export default function Services() {
  const { hash } = useLocation();
  const linkedService = services.find(({ id }) => hash === `#${id}`);
  if (linkedService) return <Navigate replace to={`/services/${linkedService.id}`} />;

  return (
    <>
      <PageIntro label="Services" title="Digital tools built around your business.">
        Explore website development in Lebanon, e-commerce, and custom software for the work behind the scenes.
      </PageIntro>
      <section className="wrap section" aria-label="Services">
        <ServiceCards />
      </section>
      <ProjectPrompt />
    </>
  );
}

export function ServiceDetail() {
  const { serviceId } = useParams();
  const service = services.find(({ id }) => id === serviceId);
  if (!service) return <NotFound />;

  const { id, name, description, challenge, capabilities, audience, visual, project, topic } = service;
  const related = projects.find((item) => item.id === project);

  return (
    <>
      <PageIntro label="Services" title={name}>{description}</PageIntro>
      <section className="wrap section detail-layout">
        <TextLink to="/services">All services</TextLink>
        <div className="service-overview glass-panel">
          <div>
            <span className="icon-tile"><Icon name={id} size={23} /></span>
            <h2>What this service covers</h2>
            <p>{challenge}</p>
            <h3>What we can deliver</h3>
            <ul className="check-list">
              {capabilities.map((capability) => <li key={capability}><Icon name="check" size={17} />{capability}</li>)}
            </ul>
            <h3>Who it’s for</h3>
            <p>{audience}</p>
            {related && <p className="related">Related professional work <TextLink to={`/work/${related.id}`}>{related.title}</TextLink></p>}
            <div className="actions">
              <QuoteLink service={id} aria-label={`Get a quote for ${name}`}>Get a quote</QuoteLink>
              <WhatsAppLink topic={topic} />
            </div>
          </div>
          <InterfaceMockup type={visual} />
        </div>
      </section>
    </>
  );
}
