import { TextLink } from "../ui/Actions.jsx";
import { InterfaceMockup } from "../ui/Mockups.jsx";

export default function ProjectCard({ project }) {
  const { id, title, area, kind, visual, overview, contribution } = project;
  return (
    <article className="project-card glass-panel">
      <InterfaceMockup type={visual} />
      <div className="project-card-copy">
        <p className="project-category">{area} <span aria-hidden="true">/</span> {kind}</p>
        <h2>{title}</h2>
        <p>{overview}</p>
        <p className="project-contribution"><strong>Development work</strong> {contribution}</p>
        <TextLink to={`/work/${id}`} label={`View case study for ${title}`}>View case study</TextLink>
      </div>
    </article>
  );
}
