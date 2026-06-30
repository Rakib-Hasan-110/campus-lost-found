import { processSteps } from "../data/mockData";
import "./HowItWorks.css";

export default function HowItWorks() {
  return (
    <section className="section how-it-works" id="how-it-works">
      <div className="container">
        <span className="eyebrow">The process</span>
        <h2 className="section-heading">Three steps, no sign-up required</h2>
        <p className="section-subtext">
          A nickname is all you need. The platform does the rest — no passwords, no waiting for
          approval.
        </p>

        <ol className="steps">
          {processSteps.map((step) => (
            <li className="step" key={step.id}>
              <span className="step__number">{String(step.id).padStart(2, "0")}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__description">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
