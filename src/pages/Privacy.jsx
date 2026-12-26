import { contactEmail } from "../data/contact.js";
import { PageIntro } from "../components/ui/Headings.jsx";

export default function Privacy() {
  return (
    <>
      <PageIntro label="Privacy" title="Project inquiry privacy">
        How the website handles the information you share when you contact Nasr Digital.
      </PageIntro>
      <section className="wrap section prose" aria-label="Inquiry privacy details">
        <h2>Information you provide</h2>
        <p>The inquiry form collects your contact details and the project information you choose to share. Nasr Digital uses that information to review your inquiry, follow up, and discuss scope and pricing. Please leave out passwords, payment details, and other sensitive information.</p>
        <h2>What happens when you send an inquiry</h2>
        <p>The form sends your information to EmailJS, which delivers it to Nasr Digital’s email inbox. If you use the email fallback, your email provider handles delivery. If you contact us through WhatsApp, WhatsApp handles the conversation under its own privacy terms.</p>
        <h2>Questions about your information</h2>
        <p>For questions about an inquiry, or to ask about access, correction, or deletion, email <a href={"mailto:" + contactEmail}>{contactEmail}</a>.</p>
      </section>
    </>
  );
}
