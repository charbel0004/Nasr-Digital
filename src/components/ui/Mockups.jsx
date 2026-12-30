import Icon from "./Icon.jsx";
import "./mockups.css";

const records = {
  website: ["Studio North", "Service website", ["Brand strategy", "Design services", "Book a consultation"], "websites"],
  store: ["Field & Form", "Storefront", ["Studio collection", "Everyday objects", "Shopping bag"], "commerce"],
  inventory: ["Stockroom", "Inventory", ["Canvas tote", "Oak side table", "Ceramic cup"], "pos"],
  workflow: ["Operations", "Approval queue", ["Purchase request", "Equipment review", "Monthly report"], "automation"],
  admissions: ["Admissions", "Application review", ["Application A–104", "Application A–105", "Application A–106"], "websites"],
  portal: ["Student services", "My requests", ["Enrollment letter", "Document request", "Account update"], "software"],
  installments: ["Account services", "Installment requests", ["Plan P–209", "Plan P–210", "Plan P–211"], "calendar"],
  support: ["Service desk", "Support tickets", ["Monitor setup", "Room reservation", "Account access"], "chat"],
};

function BrowserBar({ name }) {
  return <div className="mock-browser"><i /><i /><i /><span>{name}</span></div>;
}

function Chart() {
  return (
    <svg className="mock-chart" viewBox="0 0 400 115" fill="none" preserveAspectRatio="none">
      <path d="M0 20h400M0 47h400M0 74h400M0 101h400" stroke="#E4EBF5" />
      <path d="M0 97C20 98 24 88 49 89S86 77 108 81 142 48 165 55 188 71 211 64 234 32 257 38 285 55 307 44 342 25 358 28 382 24 400 10V115H0Z" fill="#E8F1FF" />
      <path d="M0 97C20 98 24 88 49 89S86 77 108 81 142 48 165 55 188 71 211 64 234 32 257 38 285 55 307 44 342 25 358 28 382 24 400 10" stroke="#2563EB" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Dashboard() {
  return (
    <div className="mock-window dashboard-window">
      <BrowserBar name="Operations workspace" />
      <div className="dashboard-frame">
        <div className="mock-sidebar">
          <b><span>O</span> Orbit</b>
          <div>WORKSPACE</div>
          <span className="mock-current"><Icon name="dashboards" size={12} /> Overview</span>
          <span><Icon name="commerce" size={12} /> Orders</span>
          <span><Icon name="pos" size={12} /> Inventory</span>
          <span><Icon name="target" size={12} /> Reports</span>
        </div>
        <div className="dashboard-body">
          <div className="mock-topline"><div><b>Sales overview</b><small>Track activity across your business</small></div><span>Last 7 days</span></div>
          <div className="mock-stats">
            <div><small>Revenue</small><b>$24,680</b><em>+8.4%</em></div>
            <div><small>Orders</small><b>486</b><em>+5.2%</em></div>
            <div><small>Items in stock</small><b>1,248</b><em>Across 3 locations</em></div>
          </div>
          <div className="mock-chart-box">
            <b>Sales activity</b><Chart />
            <div className="mock-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          </div>
          <div className="mock-bottom"><b>Recent orders</b><div><span>Order #1042</span><span>Delivered</span></div></div>
        </div>
      </div>
    </div>
  );
}

function StoreArtwork() {
  return (
    <div className="store-art">
      <svg viewBox="0 0 160 130" aria-hidden="true">
        <ellipse cx="87" cy="106" rx="53" ry="10" fill="#b69267" opacity=".28" />
        <path d="M63 108V79h46v29m-52-27h58" stroke="#6c4c37" strokeWidth="4" fill="none" />
        <path d="M55 34c-6-11 6-18 17-17l31 4c9 1 15 6 15 15l-5 32c-1 7-6 12-14 13l-36 1c-10 0-16-5-16-12z" fill="#825843" />
        <path d="M54 35c0-9 8-15 16-14l31 4c9 1 13 5 13 13l-5 22c-1 7-5 10-12 11l-37 1c-8 0-10-5-9-12z" fill="#c0875f" />
        <path d="m53 63 42-1c9 0 15 4 15 9l-4 8H57c-9-1-10-11-4-16z" fill="#a87350" />
      </svg>
    </div>
  );
}

function Phone() {
  return (
    <div className="mock-phone">
      <i />
      <div className="phone-nav"><b>Field & Form</b><Icon name="commerce" size={13} /></div>
      <div className="phone-copy">Objects for<br />everyday living.</div>
      <StoreArtwork />
      <div className="phone-caption"><b>Studio lounge chair</b><span>Explore collection <Icon name="arrow" size={11} /></span></div>
    </div>
  );
}

export function HeroMockup() {
  return (
    <figure className="hero-figure">
      <div className="hero-mockup" role="img" aria-label="Illustration of a sales dashboard with a revenue chart, stock figures, and a mobile furniture storefront">
        <div aria-hidden="true"><Dashboard /><Phone /></div>
      </div>
      <figcaption>Illustrative interfaces <span aria-hidden="true">/</span> Dashboard & mobile storefront</figcaption>
    </figure>
  );
}

const studentHubAreas = [
  ["websites", "Courses & syllabi", "Academic portal"],
  ["dashboards", "Grades & GPA", "Academic progress"],
  ["calendar", "Academic calendar", "Dates and events"],
  ["software", "Forms & payments", "Requests and decisions"],
];

export function InterfaceMockup({ type }) {
  if (type === "student-hub") {
    return (
      <figure className="interface-figure">
        <div className="interface-stage" role="img"
          aria-label="Illustration of Student Hub showing courses and syllabi, grades and GPA, the academic calendar, and forms and payments">
          <div className="mock-window" aria-hidden="true">
            <BrowserBar name="Student Hub" />
            <div className="project-ui">
              <div className="mock-topline"><b>Student Hub</b></div>
              <div className="hub-preview-grid">
                {studentHubAreas.map(([icon, title, detail]) => (
                  <div key={title}>
                    <Icon name={icon} />
                    <b>{title}</b>
                    <small>{detail}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <figcaption>Illustrative interface</figcaption>
      </figure>
    );
  }
  if (type === "dashboard") {
    return (
      <figure className="interface-figure">
        <div className="interface-stage tone-dashboard" role="img" aria-label="Illustrative dashboard with sales figures and a trend chart">
          <div aria-hidden="true"><Dashboard /></div>
        </div>
        <figcaption>Illustrative interface</figcaption>
      </figure>
    );
  }

  const [name, title, rows, icon] = records[type];
  const storefront = type === "store" || type === "website";
  return (
    <figure className="interface-figure">
      <div className={`interface-stage tone-${type}`} role="img" aria-label={`Illustration of a ${title.toLowerCase()} screen showing ${rows.join(", ")}`}>
        <div className="mock-window project-window" aria-hidden="true">
          <BrowserBar name={name} />
          <div className="project-screen">
            <div className="project-rail"><Icon name={icon} size={19} /><i /><i /><i /></div>
            <div className="project-ui">
              <div className="mock-topline"><div><small>{name}</small><b>{title}</b></div><span>Overview</span></div>
              {storefront ? (
                <div className="store-preview">
                  <div><b>{rows[0]}</b><small>{rows[1]}</small><span>{rows[2]}</span></div>
                  {type === "store" ? <StoreArtwork /> : <div className="studio-art"><Icon name="software" size={42} /></div>}
                </div>
              ) : (
                <div className="mock-table">
                  <div><b>{type === "inventory" ? "Product" : "Request"}</b><b>Status</b></div>
                  {rows.map((row, index) => <div key={row}><span>{row}</span><span className={`state-${index}`}>{(type === "inventory" ? ["In stock", "Low stock", "In stock"] : ["In review", "Submitted", "Complete"])[index]}</span></div>)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <figcaption>Illustrative interface</figcaption>
    </figure>
  );
}
