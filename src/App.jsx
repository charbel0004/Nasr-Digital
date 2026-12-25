import { useEffect, useRef } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Home, Services, Solutions, About } from "./pages/Marketing.jsx";
import Quote from "./pages/Quote.jsx";
import Work from "./pages/Work.jsx";
import FooterContacts from "./components/FooterContacts.jsx";

const pages = [
  ["/", "Home", Home],
  ["/services", "Services", Services],
  ["/solutions", "Solutions", Solutions],
  ["/work", "Work", Work],
  ["/about", "About", About],
  ["/quote", "Request a quote", Quote],
];

function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="mark" aria-hidden="true"><i>N</i><i>D</i></span>
      <span>Nasr <strong>Digital</strong></span>
    </Link>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const title = pages.find(([path]) => path === pathname)?.[1] ?? "Page not found";
    document.title = title === "Home" ? "Nasr Digital | Websites & business software" : title + " | Nasr Digital";
    if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
      main.current.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <button className="skip" onClick={() => main.current.focus()}>Skip to content</button>
      <header className="site-header">
        <div className="wrap header-inner">
          <Brand />
          <nav aria-label="Main navigation">
            {pages.map(([path, title]) => (
              <NavLink key={path} to={path} end className={path === "/quote" ? "nav-quote" : undefined}>{title}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          {pages.map(([path, , Page]) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="/contact" element={<Quote />} />
          <Route path="*" element={<section className="wrap section"><h1>Page not found</h1><Link to="/">Back to the homepage</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Brand />
          <FooterContacts />
        </div>
      </footer>
    </>
  );
}
