import { Link, useParams } from "react-router-dom";
import { services } from "../data/services.js";
import { projects } from "../data/projects.js";
import { QuoteLink, TextLink, WhatsAppLink } from "../components/ui/Actions.jsx";
import { PageIntro } from "../components/ui/Headings.jsx";
import Icon from "../components/ui/Icon.jsx";
import { InterfaceMockup } from "../components/ui/Mockups.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";
import ProjectFaq from "../components/ProjectFaq.jsx";
import NotFound from "./NotFound.jsx";

function ServiceOverview({ service, detail = false }) {
  const { id, name, description, challenge, capabilities, audience, visual, project, topic } = service;
  const related = projects.find((item) => item.id === project);
  return (
    <article className="service-overview" id={id}>
      <div>
        <span className="icon-tile"><Icon name={id} size={23} /></span>
        <h2>{detail ? "What this service covers" : name}</h2>
        {!detail && <p>{description}</p>}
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
          {detail ? <WhatsAppLink topic={topic} /> : <TextLink to={`/services/${id}`} label={`Explore service: ${name}`}>Explore service</TextLink>}
        </div>
      </div>
      <InterfaceMockup type={visual} />
    </article>
  );
}

export default function Services() {
  return (
    <>
      <PageIntro label="Services" title="Digital tools built around your business.">
        Explore website development in Lebanon, e-commerce, and custom software for the work behind the scenes.
      </PageIntro>
      <section className="wrap section service-overviews" aria-label="Services">
        <nav className="jump-links" aria-label="Service sections">
          {services.map(({ id, name }) => <Link key={id} to={`/services#${id}`}>{name}</Link>)}
        </nav>
        {services.map((service) => <ServiceOverview key={service.id} service={service} />)}
      </section>
      <div className="surface"><ProjectFaq /></div>
      <ProjectPrompt />
    </>
  );
}

export function ServiceDetail() {
  const { serviceId } = useParams();
  const service = services.find(({ id }) => id === serviceId);
  if (!service) return <NotFound />;

  return (
    <>
      <PageIntro label="Services" title={service.name}>{service.description}</PageIntro>
      <div className="wrap section service-overviews">
        <TextLink to="/services">All services</TextLink>
        <ServiceOverview service={service} detail />
      </div>
      <ProjectPrompt service={service.id} topic={service.topic} />
    </>
  );
}
