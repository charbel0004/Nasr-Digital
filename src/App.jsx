import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import { getPageMeta } from "./data/metadata.js";
import { whatsappLink } from "./data/contact.js";
import { services } from "./data/services.js";
import Icon from "./components/ui/Icon.jsx";

const Services = lazy(() => import("./pages/Services.jsx"));
const ServiceDetail = lazy(() => import("./pages/Services.jsx").then(({ ServiceDetail }) => ({ default: ServiceDetail })));
const Solutions = lazy(() => import("./pages/Solutions.jsx"));
const SolutionDetail = lazy(() => import("./pages/Solutions.jsx").then(({ SolutionDetail }) => ({ default: SolutionDetail })));
const Faq = lazy(() => import("./pages/Faq.jsx"));
const Work = lazy(() => import("./pages/Work.jsx"));
const CaseStudy = lazy(() => import("./pages/Work.jsx").then(({ CaseStudy }) => ({ default: CaseStudy })));
const About = lazy(() => import("./pages/About.jsx"));
const Quote = lazy(() => import("./pages/Quote.jsx"));
const Privacy = lazy(() => import("./pages/Privacy.jsx"));

function CurrentPage({ main, lastLocation }) {
  const { pathname, hash, search } = useLocation();

  useLayoutEffect(() => {
    const { title, description, noindex } = getPageMeta(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[name="robots"]').content = noindex ? "noindex" : "index, follow";

    const address = pathname + search + hash;
    const previous = lastLocation.current;
    lastLocation.current = address;
    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) {
      anchor.tabIndex = -1;
      anchor.focus({ preventScroll: true });
      anchor.scrollIntoView();
    } else if (previous !== null && previous !== address) {
      window.scrollTo(0, 0);
      main.current.focus({ preventScroll: true });
    }
  }, [pathname, hash, search, main, lastLocation]);

  return (
    <Routes key={pathname}>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:serviceId" element={<ServiceDetail />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/solutions/:solutionId" element={<SolutionDetail />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/work" element={<Work />} />
      <Route path="/work/:projectId" element={<CaseStudy />} />
      <Route path="/about" element={<About />} />
      <Route path="/quote" element={<Quote />} />
      <Route path="/contact" element={<Quote />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const lastLocation = useRef(null);
  const isInquiry = pathname === "/quote" || pathname === "/contact";
  const service = services.find(({ id }) => pathname === `/services/${id}`);

  function skipToMain() {
    main.current.focus({ preventScroll: true });
    main.current.scrollIntoView();
  }

  return (
    <>
      <button className="skip" type="button" onClick={skipToMain}>Skip to content</button>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="wrap section" role="status">Loading page…</p>}>
          <CurrentPage main={main} lastLocation={lastLocation} />
        </Suspense>
        {!isInquiry && <a className="floating-contact" href={whatsappLink(service?.topic)}
          aria-label={service ? `Ask about ${service.name} on WhatsApp` : "Chat with Nasr Digital on WhatsApp"}>
          <Icon name="chat" size={23} />
        </a>}
      </main>
      <Footer />
    </>
  );
}
