import { useParams } from "react-router-dom";
import { projects } from "../data/projects.js";
import { PageIntro } from "../components/ui/Headings.jsx";
import { TextLink } from "../components/ui/Actions.jsx";
import { InterfaceMockup } from "../components/ui/Mockups.jsx";
import { ProjectCard } from "../components/sections/WorkPreview.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";
import NotFound from "./NotFound.jsx";

export default function Work() {
  return (
    <>
      <PageIntro label="Our work" title="Selected development work.">
        Explore applications Charbel Nasr built during professional employment, from self-service portals to internal support tools.
      </PageIntro>
      <section className="wrap section" aria-label="Selected case studies">
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} heading="h2" />)}</div>
      </section>
      <ProjectPrompt service="software" topic="custom business software" title="Have a similar workflow in mind?" />
    </>
  );
}

export function CaseStudy() {
  const { projectId } = useParams();
  const project = projects.find(({ id }) => id === projectId);
  if (!project) return <NotFound />;

  const { title, kind, area, overview, challenge, solution, features, contribution, outcome, stack, visual } = project;
  return (
    <>
      <PageIntro label={kind} title={title}>{overview}</PageIntro>
      <div className="wrap section case-layout">
        <TextLink to="/work">All case studies</TextLink>
        <div className="case-grid">
          <div>
            <p className="eyebrow">{area}</p>
            {kind === "Professional experience" && <p>Charbel Nasr contributed to this project during professional employment.</p>}
            <h2>The challenge</h2><p>{challenge}</p>
            <h2>The solution</h2><p>{solution}</p>
            <h2>Key functionality</h2><ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <h2>Development contribution</h2><p>{contribution}</p>
            <h2>What the workflow enabled</h2><p>{outcome}</p>
            {stack?.length > 0 && <><h2>Technology</h2><p>{stack.join(", ")}</p></>}
          </div>
          <InterfaceMockup type={visual} />
        </div>
      </div>
      <ProjectPrompt service="software" topic="a similar business workflow" title="Have a similar workflow in mind?" />
    </>
  );
}
