import { PageIntro } from "../components/ui/Headings.jsx";
import { TextLink } from "../components/ui/Actions.jsx";
import Icon from "../components/ui/Icon.jsx";
import Process from "../components/sections/Process.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";

const experience = [
  "Full-stack application development",
  "Business software and self-service portals",
  "Database-driven applications",
  "Workflow automation",
  "Sign-in and backend integrations",
  "Application deployment",
];

export default function About() {
  return (
    <>
      <PageIntro label="About" title="Meet Nasr Digital.">
        An independent digital solutions business in Lebanon, founded and led by developer Charbel Nasr.
      </PageIntro>
      <section className="wrap section founder">
        <div className="founder-mark" aria-hidden="true">CN</div>
        <div>
          <p className="eyebrow">Founder & developer</p>
          <h2>Charbel Nasr</h2>
          <p>I build websites and business tools around the tasks people need to get done. My professional work includes application workflows, self-service portals, and internal tools that connect forms, records, and review steps.</p>
          <p>When you work with Nasr Digital, you’ll discuss requirements and decisions directly with me, from defining what to build through testing and launch.</p>
          <ul className="check-list">
            {experience.map((item) => <li key={item}><Icon name="check" size={17} />{item}</li>)}
          </ul>
          <TextLink to="/work">Explore selected development work</TextLink>
        </div>
      </section>
      <div className="surface"><Process /></div>
      <ProjectPrompt />
    </>
  );
}
