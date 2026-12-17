import { useEffect, useRef, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === "name" && !trimmed) return "Error: Enter your name.";
  if (name === "email") {
    if (!trimmed) return "Error: Enter your email address.";
    if (!EMAIL_RE.test(trimmed)) return "Error: Enter an email like you@example.com.";
  }
  if (name === "message" && !trimmed) return "Error: Tell us a little about what you are making.";
  return "";
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    message: useRef(null),
  };
  const doneRef = useRef(null);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstInvalid = ["name", "email", "message"].find((key) => nextErrors[key]);
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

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
          <p className="contact__done" role="status" ref={doneRef} tabIndex={-1}>
            Message sent. We reply within two working days.
          </p>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="form__field">
              <label htmlFor="contact-name">Your name</label>
              <input
                ref={fieldRefs.name}
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
              />
              {errors.name && (
                <p id="contact-name-error" className="form__error">
                  <span aria-hidden="true">!</span> {errors.name}
                </p>
              )}
            </div>

            <div className="form__field">
              <label htmlFor="contact-email">Email</label>
              <input
                ref={fieldRefs.email}
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
              {errors.email && (
                <p id="contact-email-error" className="form__error">
                  <span aria-hidden="true">!</span> {errors.email}
                </p>
              )}
            </div>

            <div className="form__field">
              <label htmlFor="contact-message">What are you making?</label>
              <textarea
                ref={fieldRefs.message}
                id="contact-message"
                name="message"
                rows="4"
                required
                enterKeyHint="send"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              />
              {errors.message && (
                <p id="contact-message-error" className="form__error">
                  <span aria-hidden="true">!</span> {errors.message}
                </p>
              )}
            </div>

            <button className="btn btn--light form__submit" type="submit">Send message</button>
          </form>
        )}
      </div>
    </section>
  );
}
