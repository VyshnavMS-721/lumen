import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // Connect this to your form service (Formspree, Netlify Forms, your API...).
    setSent(true);
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap contact__grid">
        <div>
          <h2 className="contact__title">Have a project in mind?</h2>
          <a className="contact__mail" href="mailto:hello@lumen.studio">hello@lumen.studio</a>
        </div>

        {sent ? (
          <p className="contact__done" role="status">Message sent. We reply within two working days.</p>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>
              Your name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              What are you making?
              <textarea name="message" rows="4" required />
            </label>
            <button className="btn btn--light" type="submit">Send message</button>
          </form>
        )}
      </div>
    </section>
  );
}
