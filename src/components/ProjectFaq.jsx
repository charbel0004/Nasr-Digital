import { whatsappLink } from "../data/contact.js";
import Icon from "./ui/Icon.jsx";

const questions = [
  ["How much does a website cost?", "The quote depends on scope, the content you already have, and features such as booking, checkout, or integrations. Share your priorities and budget range if you have one so we can discuss a suitable first version."],
  ["How long does development take?", "Timing depends on the scope, content and data readiness, and review rounds. If you have a specific date, include it in your inquiry so we can discuss what is feasible."],
  ["Can you redesign an existing website?", "Yes. We can review the current site, identify what users need to do more easily, and plan updates to design, content, or functionality. Share the URL so we can understand the starting point."],
  ["Can you integrate with existing systems?", "Where your tools support it, we can connect websites and business applications to existing systems. We review the available integrations and access requirements during discovery."],
  ["Do you provide hosting and maintenance?", "We can discuss hosting, deployment, and ongoing maintenance during scoping. Responsibilities and support terms depend on the project agreement."],
  ["What happens after I submit a project inquiry?", "We review your brief and follow up to clarify requirements, priorities, and timing. That conversation helps us define the scope and prepare a quote."],
];

export default function ProjectFaq() {
  return (
    <section className="wrap section faq" aria-labelledby="project-faq">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 id="project-faq">Before you get started.</h2>
        <a className="text-link" href={whatsappLink("a question about a project")}>Ask us on WhatsApp <Icon name="up" size={15} /></a>
      </div>
      <div className="faq-questions">
        {questions.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
    </section>
  );
}
