import ProjectFaq from "../components/ProjectFaq.jsx";
import { PageIntro } from "../components/ui/Headings.jsx";

export default function Faq() {
  return (
    <>
      <PageIntro label="Project FAQ" title="Before you get started.">
        Find answers about pricing, project timelines, and working with Nasr Digital.
      </PageIntro>
      <ProjectFaq />
    </>
  );
}
