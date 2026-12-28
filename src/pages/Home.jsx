import { Link } from "react-router-dom";
import { ButtonLink, QuoteLink } from "../components/ui/Actions.jsx";
import Icon from "../components/ui/Icon.jsx";
import { HeroMockup } from "../components/ui/Mockups.jsx";
import { location } from "../data/contact.js";

const destinations = [
  { to: "/services", icon: "software", title: "Services", description: "Websites, online stores, and custom tools for your business." },
  { to: "/solutions", icon: "target", title: "Solutions", description: "Find a starting point for the workflow you want to improve." },
  { to: "/work", icon: "dashboards", title: "Our work", description: "Explore selected portals, dashboards, and internal tools." },
  { to: "/about", icon: "chat", title: "About", description: "Meet the developer and see how a project takes shape." },
];

export default function Home() {
  return (
    <>
      <section className="dark hero-band">
        <div className="wrap hero">
          <div className="hero-copy">
            <p className="eyebrow">Websites & custom software</p>
            <h1>Digital solutions.<br /><em>Real business impact.</em></h1>
            <p className="intro-copy">We build websites, online stores, and business software around the way you work.</p>
            <div className="actions">
              <QuoteLink />
              <ButtonLink to="/work" variant="outline">Explore Our Work</ButtonLink>
            </div>
            <p className="hero-location"><Icon name="pin" size={17} /> Based in {location} · Available worldwide</p>
          </div>
          <HeroMockup />
        </div>
      </section>
      <section className="wrap home-directory" aria-labelledby="home-directory-title">
        <h2 id="home-directory-title">Explore Nasr Digital</h2>
        <div className="directory-grid">
          {destinations.map(({ to, icon, title, description }) => (
            <Link to={to} className="directory-card" key={to}>
              <span className="icon-tile"><Icon name={icon} size={21} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Icon name="up" size={17} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
