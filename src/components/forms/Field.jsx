import { useId } from "react";

export default function Field({ name, label, required, error, as: Control = "input", onChange, ...props }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label} <small>({required ? "required" : "optional"})</small></label>
      <Control id={id} name={name} required={required} aria-invalid={error ? true : undefined}
        aria-describedby={error ? id + "-error" : undefined} onChange={onChange} {...props} />
      {error && <p className="field-error" id={id + "-error"}>{error}</p>}
    </div>
  );
}
