import { QuoteLink, WhatsAppLink } from "../ui/Actions.jsx";

export default function ProjectPrompt({
  service,
  topic,
  title = "Have a project in mind? Let's build it.",
  description = "Tell us about your business and what you want to achieve. We'll discuss the right solution for your needs.",
}) {
  return (
    <section className="dark project-prompt">
      <div className="wrap prompt-inner">
        <div><h2>{title}</h2><p>{description}</p></div>
        <div className="actions"><QuoteLink service={service} /><WhatsAppLink topic={topic} /></div>
      </div>
    </section>
  );
}
