import { projects } from "../../data/projects.js";
import { ButtonLink, TextLink } from "../ui/Actions.jsx";
import { SectionHeading } from "../ui/Headings.jsx";
import { InterfaceMockup } from "../ui/Mockups.jsx";

export function ProjectCard({ project, heading: Heading = "h3" }) {
  const { id, title, area, kind, visual, challenge, solution } = project;
  return (
    <article className="project-card">
      <InterfaceMockup type={visual} />
      <div className="project-card-copy">
        <p className="project-category">{area} <span aria-hidden="true">/</span> {kind}</p>
        <Heading>{title}</Heading>
        <p><strong>Challenge</strong> {challenge}</p>
        <p><strong>Solution</strong> {solution}</p>
        <TextLink to={`/work/${id}`} label={`View case study for ${title}`}>View case study</TextLink>
      </div>
    </article>
  );
}

export default function WorkPreview() {
  return (
    <section className="surface">
      <div className="wrap section">
        <SectionHeading label="Selected work" title="Software built for real workflows."
          action={<ButtonLink to="/work" variant="outline">View all work</ButtonLink>}>
          Selected projects from Charbel Nasr’s professional employment.
        </SectionHeading>
        <div className="project-grid">
          {projects.slice(0, 2).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
