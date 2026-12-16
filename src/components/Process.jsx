import { steps } from "../data/content.js";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <h2 className="section__title">How a project runs</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="steps__item">
              <span className="steps__n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
