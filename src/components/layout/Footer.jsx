import { Link } from "react-router-dom";
import { services } from "../../data/services.js";
import FooterContacts from "../FooterContacts.jsx";
import Brand from "./Brand.jsx";
import { navigation } from "./navigation.js";

export default function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Websites, online stores, and business software built around the way you work.</p>
          </div>
          <div>
            <h2>Services</h2>
            <ul className="footer-list">
              {services.map(({ id, name }) => <li key={id}><Link to={`/services/${id}`}>{name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2>Explore</h2>
            <ul className="footer-list">
              {navigation.map(({ to, label }) => <li key={to}><Link to={to}>{label}</Link></li>)}
              <li><Link to="/quote">Start a Project</Link></li>
            </ul>
          </div>
          <div><h2>Get in touch</h2><FooterContacts /></div>
        </div>
        <div className="footer-bottom"><small>© {new Date().getFullYear()} Nasr Digital</small><Link to="/privacy">Privacy notice</Link></div>
      </div>
    </footer>
  );
}
