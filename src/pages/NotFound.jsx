import { ButtonLink } from "../components/ui/Actions.jsx";

export default function NotFound() {
  return (
    <section className="wrap section prose">
      <h1>Page not found</h1>
      <p>Check the address or return to the homepage.</p>
      <div className="actions"><ButtonLink to="/">Back to home</ButtonLink></div>
    </section>
  );
}
