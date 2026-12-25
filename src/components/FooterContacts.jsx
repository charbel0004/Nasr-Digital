import { contactEmail, whatsappNumber, whatsappUrl } from "../data/contact.js";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.7 11.7a8.7 8.7 0 0 1-12.9 7.6l-4.4 1.2 1.2-4.2a8.7 8.7 0 1 1 16.1-4.6Z" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      <path fill="currentColor" d="M9.1 7.4c-.2-.4-.4-.4-.7-.4h-.5c-.4 0-1.2.8-1.2 1.9s.8 2.2 1 2.4c.1.2 1.7 2.7 4.2 3.7 2.1.8 2.5.6 3 .6.5-.1 1.5-.7 1.7-1.3.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.6-.3l-1.7-.8c-.3-.1-.5-.1-.7.2l-.8.9c-.2.2-.4.2-.6.1-1.5-.6-2.4-1.4-3-2.5-.2-.3 0-.4.1-.5l.5-.6c.1-.2.2-.4.1-.7l-.9-1.6Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export default function FooterContacts() {
  return (
    <div className="footer-links">
      <a className="footer-contact" href={whatsappUrl}>
        <span className="footer-icon footer-icon-whatsapp"><WhatsAppIcon /></span>
        <span><strong>WhatsApp</strong><span className="footer-contact-detail">{whatsappNumber}</span></span>
        <span className="footer-contact-arrow" aria-hidden="true">↗</span>
      </a>
      <a className="footer-contact" href={"mailto:" + contactEmail}>
        <span className="footer-icon"><MailIcon /></span>
        <span><strong>Email</strong><span className="footer-contact-detail">{contactEmail}</span></span>
        <span className="footer-contact-arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
