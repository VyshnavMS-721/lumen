import { services } from "../data/content.js";

export default function Services() {
  return (
    <section id="services" className="section section--tint">
      <div className="wrap">
        <h2 className="section__title">What we do</h2>
        <div className="services">
          {services.map((s) => (
            <article key={s.title} className="services__item">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
