import { SectionHeading } from "../ui/Headings.jsx";

const stages = [
  ["Discovery", "Understand your business, requirements, and the challenges you want to solve."],
  ["Planning & Design", "Agree on the scope, user experience, and visual direction."],
  ["Development", "Build the agreed solution and review how it handles real tasks."],
  ["Testing & Launch", "Check functionality and usability, then prepare for deployment."],
  ["Ongoing Support", "Discuss maintenance and future improvements within the agreed scope."],
];

export default function Process() {
  return (
    <section className="wrap section">
      <SectionHeading label="The process" title="From first conversation to launch." />
      <ol className="process">
        {stages.map(([name, description], index) => (
          <li key={name}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{name}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
