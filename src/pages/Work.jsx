import { useParams } from "react-router-dom";
import { projects } from "../data/projects.js";
import { PageIntro } from "../components/ui/Headings.jsx";
import { ButtonLink, TextLink } from "../components/ui/Actions.jsx";
import { InterfaceMockup } from "../components/ui/Mockups.jsx";
import ProjectCard from "../components/sections/ProjectCard.jsx";
import ProjectPrompt from "../components/sections/ProjectPrompt.jsx";
import NotFound from "./NotFound.jsx";

export default function Work() {
  return (
    <>
      <PageIntro label="Our work" title="Selected development work.">
        See what Charbel Nasr built during professional employment, how each application works, and what it helps people do.
      </PageIntro>
      <section className="wrap section" aria-label="Selected case studies">
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
      </section>
      <ProjectPrompt service="software" topic="custom business software" title="Have a similar workflow in mind?" />
    </>
  );
}

export function CaseStudy() {
  const { projectId } = useParams();
  const project = projects.find(({ id }) => id === projectId);
  if (!project) return <NotFound />;

  const { title, kind, area, overview, challenge, contribution, workflow, capabilities, outcome, benefits, stack, visual, publicUrl } = project;
  const items = capabilities ?? workflow;
  const ItemList = capabilities ? "ul" : "ol";
  return (
    <>
      <PageIntro label={kind} title={title}>{overview}</PageIntro>
      <div className="wrap section detail-layout">
        <div className="case-links">
          <TextLink to="/work">All case studies</TextLink>
          {publicUrl && <ButtonLink to={publicUrl} variant="outline" icon="up">View live application</ButtonLink>}
        </div>
        <div className="case-study glass-panel">
          <div className="case-grid">
            <div className="case-context">
              <section aria-labelledby="case-challenge">
                <h2 id="case-challenge">The challenge</h2>
                <p>{challenge}</p>
              </section>
              <section aria-labelledby="case-contribution">
                <h2 id="case-contribution">What Charbel built</h2>
                <p>{contribution}</p>
              </section>
            </div>
            <div>
              <p className="case-area">{area}</p>
              <InterfaceMockup type={visual} />
            </div>
          </div>
          <section className="case-workflow" aria-labelledby="case-workflow">
            <h2 id="case-workflow">{capabilities ? `What ${title} does` : "How it works"}</h2>
            <ItemList>
              {items.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ItemList>
          </section>
          <section className="case-outcome" aria-labelledby="case-outcome">
            <h2 id="case-outcome">What it made possible</h2>
            <p>{outcome}</p>
            {benefits?.length > 0 && (
              <dl className="case-benefits">
                {benefits.map(({ audience, description }) => (
                  <div key={audience}>
                    <dt>{audience}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
          {stack?.length > 0 && (
            <section className="case-technology" aria-labelledby="case-technology">
              <h2 id="case-technology">Technology</h2>
              <p>{stack.join(", ")}</p>
            </section>
          )}
        </div>
      </div>
      <ProjectPrompt service="software" topic="a similar business workflow" title="Have a similar workflow in mind?" />
    </>
  );
}
