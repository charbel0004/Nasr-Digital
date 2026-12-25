import storefront from "../assets/storefront.jpg";
import retail from "../assets/retail.jpg";
import { Link, useSearchParams } from "react-router-dom";
import { services } from "../data/services.js";
import { whatsappUrl } from "../data/contact.js";
import ProjectFaq from "../components/ProjectFaq.jsx";
import { WorkPreview } from "./Work.jsx";

const goals = [
  { title: "Get your business online", description: "Give people a clear way to find you, see what you offer, and book or get in touch.", ids: ["websites"] },
  { title: "Start selling online", description: "Turn your catalog into a storefront where customers can browse and place orders.", ids: ["commerce"] },
  { title: "Simplify daily operations", description: "Bring sales, stock, requests, and reporting into a workflow your team can use every day.", ids: ["software", "pos", "automation", "dashboards"] },
];

function QuoteLink({ service, children = "Request a quote" }) {
  return <Link className="button" to={service ? "/quote?service=" + service : "/quote"}>{children} <span aria-hidden="true">↗</span></Link>;
}

function ServiceCards({ detailed = false }) {
  return (
    <div className="cards service-cards">
      {services.map(({ id, name, description, examples }) => (
        <article key={id} id={id}>
          <h3>{name}</h3>
          <p>{description}</p>
          {detailed && <p className="examples">{examples}</p>}
          <Link to={"/quote?service=" + id}>Request a quote <span className="sr-only">for {name}</span>↗</Link>
        </article>
      ))}
    </div>
  );
}

function Process() {
  return (
    <section className="wrap section">
      <h2>From first conversation to launch</h2>
      <ol className="process">
        <li><h3>Share your goal</h3><p>Tell us what you want to achieve and what you already have.</p></li>
        <li><h3>Review the scope</h3><p>Discuss what goes into the first version, the timeline, and how the work is priced.</p></li>
        <li><h3>Build and test</h3><p>Review the work with your team and test the key tasks before it goes live.</p></li>
      </ol>
    </section>
  );
}

function ProjectPrompt() {
  return (
    <section className="wrap section">
      <div className="cta">
        <div><h2>What’s next for your business?</h2><p>Send us a project brief or start a conversation on WhatsApp.</p></div>
        <div className="actions"><QuoteLink /><a className="secondary" href={whatsappUrl}>WhatsApp ↗</a></div>
      </div>
    </section>
  );
}

function RetailFeature() {
  return (
    <section className="wrap section retail-feature">
      <img src={retail} width="1672" height="941" loading="lazy"
        alt="Example of a shop owner checking stock and sales on a touchscreen" />
      <div>
        <h2>Know what sold and what to reorder.</h2>
        <p>Connect checkout to your inventory so every sale updates stock levels. See which products are running low before your next order.</p>
        <Link to="/quote?service=pos">Discuss a POS system ↗</Link>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <div className="launch-hero">
        <section className="wrap hero">
          <div>
            <p className="hero-location">Based in Lebanon · Working worldwide</p>
            <h1>Take your<br /> business <em>digital.</em></h1>
            <p>We build websites, online stores, and business software that help you reach customers and manage daily operations.</p>
            <div className="actions"><QuoteLink /><a className="secondary" href={whatsappUrl}>Chat on WhatsApp ↗</a></div>
          </div>
          <img className="launch-visual" src={storefront} width="1448" height="1086" fetchPriority="high"
            alt="Example furniture storefront shown on a laptop and phone" />
        </section>
      </div>
      <section className="wrap section">
        <h2>What do you want to do next?</h2>
        <div className="cards goal-cards">
          {goals.map(({ title, description, ids }) => (
            <article key={title}>
              <h3>{title}</h3><p>{description}</p>
              <Link to={"/solutions?goal=" + ids[0]}>Explore options <span className="sr-only">to {title.toLowerCase()}</span>↗</Link>
            </article>
          ))}
        </div>
      </section>
      <RetailFeature />
      <WorkPreview />
      <section className="wrap section">
        <div className="section-heading"><h2>What we build</h2><Link to="/services">Explore all services ↗</Link></div>
        <ServiceCards />
      </section>
      <Process />
      <ProjectPrompt />
    </>
  );
}

export function Services() {
  return (
    <>
      <section className="wrap page-intro">
        <h1>Build what your business needs.</h1>
        <p>From your first website or online store to the tools that run the business behind it.</p>
      </section>
      <section className="wrap section" aria-label="Services"><ServiceCards detailed /></section>
      <RetailFeature />
      <ProjectFaq />
      <ProjectPrompt />
    </>
  );
}

export function Solutions() {
  const [search] = useSearchParams();
  const selected = goals.find(({ ids }) => ids.includes(search.get("goal")));
  const orderedGoals = selected ? [selected, ...goals.filter((goal) => goal !== selected)] : goals;

  return (
    <>
      <section className="wrap page-intro">
        <h1>Start with what you want to improve.</h1>
        <p>Find a starting point that fits how your business works today.</p>
      </section>
      <section className="wrap section solution-list">
        {orderedGoals.map(({ title, description, ids }) => (
          <article key={title} className="solution-row" data-selected={selected?.title === title || undefined}>
            <div><h2>{title}</h2><p>{description}</p></div>
            <ul>
              {services.filter(({ id }) => ids.includes(id)).map(({ id, name, examples }) => (
                <li key={id}><Link to={"/quote?service=" + id}>{name} ↗</Link><p>{examples}</p></li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <ProjectPrompt />
    </>
  );
}

export function About() {
  return (
    <>
      <section className="wrap page-intro">
        <h1>Meet Nasr Digital.</h1>
        <p>Nasr Digital helps businesses in Lebanon and abroad grow through websites, e-commerce, and software built around their needs.</p>
        <p>Charbel Nasr leads the business. He has developed and supported self-service portals, application workflows, and internal support tools.</p>
      </section>
      <WorkPreview />
      <Process />
      <ProjectPrompt />
    </>
  );
}
