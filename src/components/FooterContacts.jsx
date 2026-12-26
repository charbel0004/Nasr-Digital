import { contactEmail, location, socialLinks, whatsappNumber, whatsappUrl } from "../data/contact.js";
import Icon from "./ui/Icon.jsx";

export default function FooterContacts() {
  return (
    <ul className="footer-list contact-links">
      <li><a href={"mailto:" + contactEmail}><Icon name="mail" size={17} />{contactEmail}</a></li>
      <li><a href={whatsappUrl}><Icon name="chat" size={17} />{whatsappNumber}</a></li>
      <li><span><Icon name="pin" size={17} />{location} · Available worldwide</span></li>
      {socialLinks.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
    </ul>
  );
}
