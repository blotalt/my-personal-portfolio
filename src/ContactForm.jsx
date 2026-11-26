import { useState } from "react";
import { useLang } from "./i18n";
import "./ContactForm.css";

/*
 * Contact form (adapted from the downloaded portfolio's form).
 * The site has no server, so instead of posting anywhere it opens the visitor's own
 * email app with the message filled in. Nothing is sent to a third party.
 * To use a form service later, replace the mailto in handleSubmit with a fetch().
 */

const COPY = {
  title: { en: "Send a message", km: "ផ្ញើសារ" },
  name: { en: "Your name", km: "ឈ្មោះរបស់អ្នក" },
  email: { en: "Your email", km: "អ៊ីមែលរបស់អ្នក" },
  subject: { en: "Subject", km: "ប្រធានបទ" },
  message: { en: "Message", km: "សារ" },
  submit: { en: "Send by email", km: "ផ្ញើតាមអ៊ីមែល" },
  hint: {
    en: "Opens your email app with this message filled in, ready to send.",
    km: "វានឹងបើកកម្មវិធីអ៊ីមែលរបស់អ្នក ជាមួយសារនេះដែលបានបំពេញរួច ត្រៀមផ្ញើ។",
  },
  opened: {
    en: "Your email app should now be open with the message ready to send. If nothing opened, email me directly at",
    km: "កម្មវិធីអ៊ីមែលរបស់អ្នកគួរតែបានបើកជាមួយសារដែលត្រៀមផ្ញើរួចហើយ។ ប្រសិនបើគ្មានអ្វីបើកទេ សូមផ្ញើអ៊ីមែលមកខ្ញុំផ្ទាល់តាម",
  },
};

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function ContactForm({ to }) {
  const { tr } = useLang();
  const [form, setForm] = useState(EMPTY);
  const [opened, setOpened] = useState(false);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    const href = `mailto:${to}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setOpened(true);
  };

  const field = (name, type = "text") => (
    <div className="hp-field">
      <label htmlFor={`cf-${name}`}>{tr(COPY[name])}</label>
      {type === "textarea" ? (
        <textarea id={`cf-${name}`} name={name} rows={4} value={form[name]} onChange={change} required />
      ) : (
        <input
          id={`cf-${name}`}
          name={name}
          type={type}
          value={form[name]}
          onChange={change}
          autoComplete={name === "email" ? "email" : name === "name" ? "name" : "off"}
          required
        />
      )}
    </div>
  );

  return (
    <form className="hp-form" onSubmit={handleSubmit}>
      <h3 className="hp-h3">{tr(COPY.title)}</h3>
      <div className="hp-form-grid">
        {field("name")}
        {field("email", "email")}
        <div className="hp-form-wide">{field("subject")}</div>
        <div className="hp-form-wide">{field("message", "textarea")}</div>
      </div>
      <div className="hp-form-foot">
        <button type="submit" className="hp-btn hp-btn-primary">
          {tr(COPY.submit)}
        </button>
        <p className="hp-form-hint">{tr(COPY.hint)}</p>
      </div>
      <p className="hp-form-status" role="status">
        {opened && (
          <>
            {tr(COPY.opened)}{" "}
            <a className="hp-textlink" href={`mailto:${to}`}>
              {to}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
