import { services } from "../../data/services.js";
import { TextLink } from "../ui/Actions.jsx";
import Icon from "../ui/Icon.jsx";

export default function ServiceCards() {
  return (
    <div className="catalog-grid">
      {services.map(({ id, name, description }) => (
        <article className="glass-panel catalog-card" key={id}>
          <span className="icon-tile"><Icon name={id} size={23} /></span>
          <h2>{name}</h2>
          <p>{description}</p>
          <TextLink to={`/services/${id}`} label={`Explore service: ${name}`}>Explore service</TextLink>
        </article>
      ))}
    </div>
  );
}
