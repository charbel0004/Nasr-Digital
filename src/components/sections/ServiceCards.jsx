import { services } from "../../data/services.js";
import { TextLink } from "../ui/Actions.jsx";
import Icon from "../ui/Icon.jsx";

export default function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map(({ id, name, description, capabilities }) => (
        <article className="service-card" key={id}>
          <span className="icon-tile"><Icon name={id} size={23} /></span>
          <h3>{name}</h3>
          <p>{description}</p>
          <ul className="capability-tags">
            {capabilities.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="card-actions">
            <TextLink to={`/services/${id}`} label={`Explore service: ${name}`}>Explore service</TextLink>
            <TextLink to={`/quote?service=${id}`} label={`Get a quote for ${name}`}>Get a quote</TextLink>
          </div>
        </article>
      ))}
    </div>
  );
}
