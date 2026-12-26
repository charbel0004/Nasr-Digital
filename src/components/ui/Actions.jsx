import { Link } from "react-router-dom";
import { whatsappLink } from "../../data/contact.js";
import Icon from "./Icon.jsx";

export function ButtonLink({ to, children, variant = "primary", icon = "arrow", ...props }) {
  const className = `button button-${variant}`;
  const content = <>{children}{icon && <Icon name={icon} size={17} />}</>;
  return to.startsWith("/")
    ? <Link to={to} className={className} {...props}>{content}</Link>
    : <a href={to} className={className} {...props}>{content}</a>;
}

export function QuoteLink({ service, children = "Start Your Project", ...props }) {
  return <ButtonLink to={service ? `/quote?service=${service}` : "/quote"} {...props}>{children}</ButtonLink>;
}

export function WhatsAppLink({ topic, children = "Chat on WhatsApp", variant = "outline" }) {
  return <ButtonLink to={whatsappLink(topic)} variant={variant} icon="chat">{children}</ButtonLink>;
}

export function TextLink({ to, children, label }) {
  return <Link className="text-link" to={to} aria-label={label}>{children}<Icon name="up" size={15} /></Link>;
}
