import { contactEmail } from "../data/contact.js";
import { quoteTypes } from "../data/services.js";

export const emptyBrief = {
  service: "",
  company: "",
  objective: "",
  description: "",
  timeline: "Flexible",
  date: "",
  budget: "",
  website: "",
  name: "",
  email: "",
  phone: "",
  preference: "Email",
};

const emailOptions = {
  publicKey: "L0HRVYHcbrnwzYxMT",
  limitRate: { id: "nasr-project-inquiry", throttle: 3000 },
};

export function getBriefEntries(values, includeContact = false) {
  const service = quoteTypes.find(({ id }) => id === values.service)?.name;
  const fields = [
    ["Project type", service],
    ["Business or company", values.company],
    ["Primary objective", values.objective],
    ["Project description", values.description],
    ["Expected timeline", values.timeline === "Specific date" ? values.date : values.timeline],
    ["Estimated budget", values.budget],
    ["Existing website", values.website],
  ];

  if (includeContact) fields.push(
    ["Full name", values.name],
    ["Email", values.email],
    ["Phone / WhatsApp", values.phone],
    ["Preferred contact method", values.preference],
  );

  return fields.filter(([, value]) => value?.trim()).map(([label, value]) => [label, value.trim()]);
}

export function emailFallback(values) {
  const entries = getBriefEntries(values, true).map(([label, value]) => `${label}: ${value}`);
  return `mailto:${contactEmail}?subject=${encodeURIComponent("Nasr Digital project inquiry")}&body=${encodeURIComponent(entries.join("\n\n"))}`;
}

export async function sendInquiry(values) {
  const { default: emailjs } = await import("@emailjs/browser");
  const message = getBriefEntries(values, true).map(([label, value]) => `${label}: ${value}`).join("\n\n");
  return emailjs.send("service_o9ob5a4", "template_mjhkmyb", {
    user_name: values.name.trim(),
    user_email: values.email.trim(),
    message,
  }, emailOptions);
}

export function validateInquiry(step, values, controls) {
  if (step === 0) return quoteTypes.some(({ id }) => id === values.service)
    ? {} : { service: "Choose a project type to continue." };

  const errors = {};
  if (step === 1) {
    if (!values.company.trim()) errors.company = "Enter your business or company name.";
    if (!values.objective.trim()) errors.objective = "Tell us the main outcome you want.";
    if (!values.description.trim()) errors.description = "Describe what you want to build or improve.";
    if (values.timeline === "Specific date" && !values.date) errors.date = "Enter your target date.";
    if (values.website.trim() && (controls.website.validity.typeMismatch || !/^https?:\/\//i.test(values.website.trim()))) {
      errors.website = "Enter a full website URL beginning with https:// or http://.";
    }
  } else {
    if (!values.name.trim()) errors.name = "Enter your full name.";
    if (!values.email.trim() || controls.email.validity.typeMismatch) errors.email = "Enter a valid email address.";
    if (values.preference === "WhatsApp" && !values.phone.trim()) errors.phone = "Enter a WhatsApp number or choose email.";
    if (values.phone.trim() && !/^[+\d\s().-]{6,35}$/.test(values.phone.trim())) errors.phone = "Enter a phone number including the country code if applicable.";
  }
  return errors;
}
