import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { quoteTypes } from "../data/services.js";

import { contactEmail, whatsappUrl } from "../data/contact.js";
import ProjectFaq from "../components/ProjectFaq.jsx";
const steps = ["Project type", "Project details", "Review & send"];
const timelines = ["Flexible", "Within a month", "In 1–3 months", "Specific date"];

function createBrief({ service, goal, timeline, date }) {
  return [
    "Nasr Digital project inquiry",
    "Project type: " + service,
    "Timeline: " + (timeline === "Specific date" ? date : timeline || "Flexible"),
    "",
    goal.trim(),
  ].join("\n");
}

export default function Quote() {
  const [search] = useSearchParams();
  const preselected = quoteTypes.find(({ id }) => id === search.get("service"));
  return (
    <>
      <QuoteBuilder key={preselected?.id ?? "blank"} defaultService={preselected?.id ?? ""} />
      <ProjectFaq />
    </>
  );
}

function QuoteBuilder({ defaultService }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(defaultService);
  const [goal, setGoal] = useState("");
  const [timeline, setTimeline] = useState("Flexible");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("idle");
  const stepTitle = useRef(null);
  const moveFocus = useRef(false);
  const serviceName = quoteTypes.find(({ id }) => id === service)?.name ?? "";
  const brief = createBrief({ service: serviceName, goal, timeline, date });
  const fallback = "mailto:" + contactEmail + "?subject=" + encodeURIComponent("Nasr Digital quote request") + "&body=" + encodeURIComponent(brief + "\n\n" + name + "\n" + address);

  useEffect(() => {
    if (moveFocus.current) {
      stepTitle.current?.focus();
      moveFocus.current = false;
    }
  }, [step, status]);

  function goTo(nextStep) {
    moveFocus.current = true;
    setStep(nextStep);
    setStatus("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
    if (step < steps.length - 1) {
      goTo(step + 1);
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        "service_o9ob5a4",
        "template_mjhkmyb",
        { user_name: name.trim(), user_email: address.trim(), message: brief },
        { publicKey: "L0HRVYHcbrnwzYxMT" },
      );
      moveFocus.current = true;
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="wrap quote-page">
      <div className="quote-intro">
        <h1>Tell us what you’re building.</h1>
        <p>Put together a short brief for your quote, or <a href={whatsappUrl}>talk it through on WhatsApp</a>.</p>
      </div>
      {status === "sent" ? (
        <div className="quote-panel">
          <h2 ref={stepTitle} tabIndex={-1}>Your brief was sent.</h2>
          <p>Nasr Digital will reply to <strong>{address}</strong> about your project.</p>
        </div>
      ) : (
        <div className="quote-layout">
          <form className="quote-panel" onSubmit={submit}>
            <ol className="quote-progress" aria-label="Quote steps">
              {steps.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}>{label}</li>)}
            </ol>
            <div className="quote-step" key={step}>
              {step === 0 && (
                <>
                  <h2 ref={stepTitle} tabIndex={-1}>What are you looking for?</h2>
                  <fieldset className="quote-options" aria-label="Project type">
                    {quoteTypes.map(({ id, name: title, description }) => (
                      <label className="quote-option" key={id}>
                        <input type="radio" name="service" value={id} checked={service === id} onChange={() => setService(id)} required />
                        <span><strong>{title}</strong><small>{description}</small></span>
                      </label>
                    ))}
                  </fieldset>
                </>
              )}
              {step === 1 && (
                <>
                  <h2 ref={stepTitle} tabIndex={-1}>What should the project do?</h2>
                  <label className="field">Your goal
                    <textarea required rows={5} maxLength={2500} value={goal} onChange={(event) => setGoal(event.target.value)} placeholder="Tell us what you want to improve and how you handle it today." />
                  </label>
                  <label className="field">Timeline
                    <select value={timeline} onChange={(event) => setTimeline(event.target.value)}>
                      {timelines.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                  {timeline === "Specific date" && (
                    <label className="field">Target date
                      <input type="date" required value={date} onChange={(event) => setDate(event.target.value)} />
                    </label>
                  )}
                </>
              )}
              {step === 2 && (
                <>
                  <h2 ref={stepTitle} tabIndex={-1}>Where should we reply?</h2>
                  <label className="field">Your name
                    <input autoComplete="name" required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} />
                  </label>
                  <label className="field">Your email
                    <input type="email" autoComplete="email" required maxLength={254} value={address} onChange={(event) => setAddress(event.target.value)} />
                  </label>
                </>
              )}
            </div>
            <div className="actions">
              {step > 0 && <button className="secondary" type="button" onClick={() => goTo(step - 1)} disabled={status === "sending"}>Back</button>}
              <button className="button" type="submit" disabled={status === "sending" || (step === 1 && !goal.trim())}>
                {status === "sending" ? "Sending…" : step === 2 ? "Send quote request" : "Continue"}
              </button>
            </div>
            {status === "error" && <p className="send-error" role="alert">Your brief couldn’t be sent. Try again or <a href={fallback}>open it in your email app</a>.</p>}
          </form>
          <aside className="brief" aria-labelledby="brief-title">
            <h2 id="brief-title">Your brief</h2>
            <dl>
              <dt>Project type</dt><dd>{serviceName || "Choose a project type"}</dd>
              <dt>Timeline</dt><dd>{timeline === "Specific date" ? date || "Choose a date" : timeline}</dd>
              <dt>Goal</dt><dd className="brief-goal">{goal.trim() || "Describe your goal in the next step"}</dd>
            </dl>
            <a href={fallback}>Email this brief directly ↗</a>
          </aside>
        </div>
      )}
    </section>
  );
}
