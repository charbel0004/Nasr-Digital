import { ButtonLink, QuoteLink, TextLink } from "../components/ui/Actions.jsx";
import { SectionHeading } from "../components/ui/Headings.jsx";
import Icon from "../components/ui/Icon.jsx";
import { HeroMockup } from "../components/ui/Mockups.jsx";
import Process from "../components/sections/Process.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";
import ServiceCards from "../components/sections/ServiceCards.jsx";
import WorkPreview from "../components/sections/WorkPreview.jsx";
import ProjectFaq from "../components/ProjectFaq.jsx";
import { location } from "../data/contact.js";

const values = [
  ["target", "Tailored solutions"],
  ["software", "Business-focused development"],
  ["chat", "Direct communication"],
  ["dashboards", "Scalable architecture"],
];

const approach = [
  ["Built around your requirements", "We start with the tasks your customers and team need to complete."],
  ["Direct access to the developer", "Discuss decisions and trade-offs with the person building your solution."],
  ["Usable and maintainable", "We consider day-to-day use and how the system will be updated after launch."],
  ["Clear scope and priorities", "Agree on deliverables and responsibilities before development begins."],
  ["Focused on practical outcomes", "Define what should improve, from submitting a request to reconciling stock."],
];

export default function Home() {
  return (
    <>
      <section className="dark hero-band">
        <div className="wrap hero">
          <div className="hero-copy">
            <p className="eyebrow">Your digital partner</p>
            <h1>Digital solutions.<br /><em>Real business impact.</em></h1>
            <p className="intro-copy">We design and develop websites, e-commerce platforms and custom business software that help businesses grow, simplify operations and work smarter.</p>
            <div className="actions">
              <QuoteLink />
              <ButtonLink to="/work" variant="outline">Explore Our Work</ButtonLink>
            </div>
            <p className="hero-location"><Icon name="pin" size={17} /> Based in {location} · Available worldwide</p>
          </div>
          <HeroMockup />
        </div>
      </section>
      <div className="value-strip">
        <ul className="wrap">
          {values.map(([icon, label]) => <li key={label}><Icon name={icon} size={20} />{label}</li>)}
        </ul>
      </div>
      <section className="wrap section">
        <SectionHeading label="What we build" title="Everything your business needs to grow digitally."
          action={<TextLink to="/services">All services</TextLink>} />
        <ServiceCards />
      </section>
      <WorkPreview />
      <section className="wrap section approach">
        <div>
          <p className="eyebrow">Why Nasr Digital</p>
          <h2>Good software starts with how your business works.</h2>
          <TextLink to="/about">Meet the developer</TextLink>
        </div>
        <ul className="check-list approach-list">
          {approach.map(([title, copy]) => (
            <li key={title}><Icon name="check" /><div><strong>{title}</strong><p>{copy}</p></div></li>
          ))}
        </ul>
      </section>
      <div className="surface"><Process /></div>
      <ProjectFaq />
      <ProjectPrompt />
    </>
  );
}
