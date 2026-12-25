import { whatsappUrl } from "../data/contact.js";

const questions = [
  ["What affects the quote?", "The main factors are the features you need, the content or data you already have, and whether the project needs to connect to another system. Share your priorities and budget range if you have one. We can discuss what belongs in the first version."],
  ["How long will it take?", "Timing depends on scope, how quickly content or data is ready, and how much review is needed. If you have an opening date, campaign, or other deadline, include it so we can discuss what’s realistic."],
  ["Can you work with the tools we already use?", "Yes, when they support the changes or integration you need. Tell us which website, POS, spreadsheets, or other software you use today and what you want to keep."],
  ["Do I need a finished plan before reaching out?", "A short description of your business, the problem, and the outcome you want is enough to start. If the project covers several services, choose the closest one or select “Help me scope it.”"],
  ["What happens after I send my inquiry?", "We review your brief and follow up to confirm requirements, timing, and any open questions. That gives us what we need to discuss scope and prepare a quote."],
];

export default function ProjectFaq() {
  return (
    <section className="wrap section faq faq-layout" aria-labelledby="project-faq">
      <div>
        <h2 id="project-faq">Before you get started</h2>
        <p>What to expect when you’re planning a website, store, or business system.</p>
        <a href={whatsappUrl}>Ask us on WhatsApp ↗</a>
      </div>
      <div className="faq-questions">
        {questions.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
    </section>
  );
}
