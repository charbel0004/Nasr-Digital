import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigation } from "./navigation.js";
import Brand from "./Brand.jsx";
import Icon from "../ui/Icon.jsx";

export default function Header() {
  const { pathname, key } = useLocation();
  const [openKey, setOpenKey] = useState(null);
  const open = openKey === key;
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") {
        setOpenKey(null);
        toggle.current.focus();
      }
    }
    function onPointer(event) {
      if (!header.current.contains(event.target)) setOpenKey(null);
    }
    const desktop = matchMedia("(min-width: 56rem)");
    function onResize(event) {
      if (event.matches) setOpenKey(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  function closeForNavigation(event) {
    setOpenKey(null);
    if (open && event.currentTarget.getAttribute("aria-current") === "page") {
      toggle.current.focus();
    }
  }

  const inQuote = pathname === "/quote" || pathname === "/contact";

  return (
    <header className="site-header dark" ref={header} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpenKey(null);
    }}>
      <div className="wrap header-inner">
        <Brand />
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open}
          aria-controls="site-nav" aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpenKey(open ? null : key)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="site-nav" aria-label="Main navigation" data-open={open}>
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={closeForNavigation}>{label}</NavLink>
          ))}
          <NavLink to="/quote" className="button button-primary nav-cta"
            aria-current={inQuote ? "page" : undefined} onClick={closeForNavigation}>
            Start a Project <Icon name="up" size={16} />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
