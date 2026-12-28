import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { contactEmail } from "../data/contact.js";
import { quoteTypes, services } from "../data/services.js";
import { emailFallback, emptyBrief, getBriefEntries, sendInquiry, validateInquiry } from "../utils/inquiry.js";
import Field from "../components/forms/Field.jsx";
import ProjectFaq from "../components/ProjectFaq.jsx";
import { WhatsAppLink } from "../components/ui/Actions.jsx";
import { PageIntro } from "../components/ui/Headings.jsx";
import Icon from "../components/ui/Icon.jsx";

const steps = ["Project type", "Requirements", "Contact & review"];
const stepTitles = ["What are you looking for?", "What does your project need?", "How should we reach you?"];
const timelines = ["Flexible", "Within a month", "In 1–3 months", "Specific date"];
const budgets = ["Under USD 1,000", "USD 1,000–3,000", "USD 3,000–7,500", "USD 7,500+", "Help me estimate"];

export default function Quote() {
  const [search] = useSearchParams();
  const requested = quoteTypes.find(({ id }) => id === search.get("service"))?.id ?? "";
  return (
    <>
      <PageIntro label="Start a project" title="Tell us what you’re building.">
        Share a few details about your business and what you want to achieve. We’ll use your brief to discuss requirements and prepare a quote.
      </PageIntro>
      <QuoteBuilder key={requested} defaultService={requested} />
      <div className="surface"><ProjectFaq /></div>
    </>
  );
}

function OfferOptions({ values, change, error }) {
  return (
    <fieldset className="quote-options" aria-describedby={error ? "service-error" : undefined}>
      <legend className="sr-only">Project type (required)</legend>
      {quoteTypes.map(({ id, name }) => (
        <label className="quote-option" key={id}>
          <input type="radio" name="service" value={id} checked={values.service === id} onChange={change}
            required aria-invalid={error ? true : undefined} aria-describedby={error ? "service-error" : undefined} />
          <Icon name={id === "other" ? "chat" : id} size={19} />
          <span>{name}</span>
        </label>
      ))}
      {error && <p className="field-error" id="service-error">{error}</p>}
    </fieldset>
  );
}

function Review({ values }) {
  return (
    <section className="review" aria-labelledby="review-title">
      <h3 id="review-title">Review your project brief</h3>
      <dl>{getBriefEntries(values, true).map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}</dl>
      <p>Your inquiry will be sent via EmailJS. <Link to="/privacy">Read the privacy notice</Link>.</p>
    </section>
  );
}

function QuoteBuilder({ defaultService }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ ...emptyBrief, service: defaultService });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const title = useRef(null);
  const sendError = useRef(null);
  const focusTarget = useRef(null);
  const sending = useRef(false);
  const form = useRef(null);
  const topic = services.find(({ id }) => id === values.service)?.topic;
  const fallback = emailFallback(values);

  useEffect(() => {
    if (!focusTarget.current) return;
    const control = focusTarget.current === "send-error"
      ? sendError.current
      : form.current?.querySelector(`[name="${focusTarget.current}"]`);
    (control ?? title.current)?.focus();
    focusTarget.current = null;
  }, [step, status, errors]);

  function change(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function goTo(next) {
    focusTarget.current = "heading";
    setErrors({});
    setStatus("idle");
    setStep(next);
  }

  async function submit(event) {
    event.preventDefault();
    if (sending.current || status === "sent") return;
    const issue = validateInquiry(step, values, event.currentTarget.elements);
    const first = Object.keys(issue)[0];
    if (first) {
      focusTarget.current = first;
      setErrors(issue);
      return;
    }
    if (step < steps.length - 1) {
      goTo(step + 1);
      return;
    }

    if (event.currentTarget.elements.company_website_check.value) {
      focusTarget.current = "heading";
      setStatus("sent");
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      await sendInquiry(values);
      focusTarget.current = "heading";
      setStatus("sent");
    } catch {
      focusTarget.current = "send-error";
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  function field(name, label, options = {}) {
    return <Field name={name} label={label} value={values[name]} error={errors[name]} onChange={change} {...options} />;
  }

  return (
    <section className="wrap section quote-layout" aria-label="Project inquiry">
      {status === "sent" ? (
        <div className="quote-panel confirmation">
          <span className="icon-tile"><Icon name="check" size={24} /></span>
          <h2 ref={title} tabIndex={-1}>Your inquiry was sent.</h2>
          <p>Nasr Digital will review your brief and follow up using your preferred contact method.</p>
          <Link className="text-link" to="/work">Explore selected work <Icon name="up" size={15} /></Link>
        </div>
      ) : (
        <form className="quote-panel" ref={form} onSubmit={submit} noValidate aria-busy={status === "sending"}>
          <ol className="quote-progress" aria-label="Inquiry progress">
            {steps.map((label, index) => (
              <li key={label} aria-current={step === index ? "step" : undefined} data-complete={index < step || undefined}>
                <span aria-hidden="true">{index + 1}</span>{label}
                {index < step && <span className="sr-only">, completed</span>}
              </li>
            ))}
          </ol>
          <h2 ref={title} tabIndex={-1}>{stepTitles[step]}</h2>
          <div className="honeypot" aria-hidden="true">
            <label>Leave this field blank<input tabIndex={-1} autoComplete="off" name="company_website_check" /></label>
          </div>
          <fieldset className="step-fields" disabled={status === "sending"}>
            <legend className="sr-only">{steps[step]}</legend>
            {step === 0 && <OfferOptions values={values} change={change} error={errors.service} />}
            {step === 1 && (
              <div className="form-grid">
                {field("company", "Business or company name", { required: true, autoComplete: "organization", maxLength: 120 })}
                {field("objective", "Primary business objective", { required: true, maxLength: 200, placeholder: "e.g. Make it easier to book a service" })}
                {field("description", "Project description", { required: true, as: "textarea", className: "description-input", rows: 5, maxLength: 2500, placeholder: "What would you like to build or improve?" })}
                {field("timeline", "Expected timeline", { required: true, as: "select", children: timelines.map((option) => <option key={option}>{option}</option>) })}
                {values.timeline === "Specific date" && field("date", "Target date", { required: true, type: "date" })}
                {field("budget", "Estimated budget range", { as: "select", children: <><option value="">Select a range</option>{budgets.map((option) => <option key={option}>{option}</option>)}</> })}
                {field("website", "Existing website URL", { type: "url", autoComplete: "url", maxLength: 300, placeholder: "https://example.com" })}
              </div>
            )}
            {step === 2 && (
              <>
                <div className="form-grid">
                  {field("name", "Full name", { required: true, autoComplete: "name", maxLength: 120 })}
                  {field("email", "Email address", { required: true, type: "email", autoComplete: "email", maxLength: 254 })}
                  {field("phone", "Phone or WhatsApp number", { required: values.preference === "WhatsApp", type: "tel", autoComplete: "tel", maxLength: 35 })}
                  {field("preference", "Preferred contact method", { required: true, as: "select", children: <><option>Email</option><option>WhatsApp</option></> })}
                </div>
                <Review values={values} />
              </>
            )}
          </fieldset>
          <div className="actions">
            {step > 0 && <button type="button" className="button button-outline" onClick={() => goTo(step - 1)} disabled={status === "sending"}>Back</button>}
            <button type="submit" className="button button-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : step === 2 ? "Send project inquiry" : "Continue"} <Icon name="arrow" size={17} />
            </button>
          </div>
          {status === "sending" && <p className="sr-only" role="status">Sending your project inquiry.</p>}
          {status === "error" && <p ref={sendError} tabIndex={-1} className="field-error send-error" role="alert">Your inquiry couldn’t be sent. Try again or <a href={fallback}>email your brief directly</a>.</p>}
        </form>
      )}
      <aside className="quote-aside" aria-labelledby="contact-options">
        <span className="icon-tile"><Icon name="chat" size={23} /></span>
        <h2 id="contact-options">Prefer to talk it through?</h2>
        <p>Share what you’re working on and we can discuss where to start.</p>
        <WhatsAppLink topic={topic} />
        <a className="text-link" href={status === "sent" ? "mailto:" + contactEmail : fallback}>
          {status === "sent" ? "Email Nasr Digital" : "Email this brief directly"} <Icon name="up" size={15} />
        </a>
        <Link className="text-link" to="/faq">Read the project FAQ <Icon name="up" size={15} /></Link>
      </aside>
    </section>
  );
}
