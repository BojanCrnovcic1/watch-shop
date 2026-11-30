import { useState, type FormEvent } from "react";

import Button from "../common/Button";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Unesite vaše ime.";
  } else if (data.name.trim().length < 2) {
    errors.name = "Ime mora sadržati najmanje 2 karaktera.";
  }

  if (!data.email.trim()) {
    errors.email = "Unesite e-mail adresu.";
  } else if (!emailPattern.test(data.email.trim())) {
    errors.email = "Unesite ispravnu e-mail adresu.";
  }

  if (!data.subject.trim()) {
    errors.subject = "Unesite predmet poruke.";
  } else if (data.subject.trim().length < 3) {
    errors.subject = "Predmet mora sadržati najmanje 3 karaktera.";
  }

  if (!data.message.trim()) {
    errors.message = "Unesite poruku.";
  } else if (data.message.trim().length < 10) {
    errors.message = "Poruka mora sadržati najmanje 10 karaktera.";
  }

  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const field = name as keyof ContactFormData;

    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // Slanje na backend biće dodato kada bude dostupan kontakt API.
    setSubmitted(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__header">
        <span className="section-eyebrow">SEND A MESSAGE</span>

        <h2>Kako vam možemo pomoći?</h2>

        <p>Popunite podatke i pripremite poruku za naš tim.</p>
      </div>

      <div className="contact-form__grid">
        <div
          className={`contact-form__field ${errors.name ? "has-error" : ""}`}
        >
          <label htmlFor="contact-name">Ime i prezime</label>

          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Vaše ime"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />

          {errors.name && (
            <span
              className="contact-form__error"
              id="contact-name-error"
              role="alert"
            >
              {errors.name}
            </span>
          )}
        </div>

        <div
          className={`contact-form__field ${errors.email ? "has-error" : ""}`}
        >
          <label htmlFor="contact-email">E-mail adresa</label>

          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="vas@email.com"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />

          {errors.email && (
            <span
              className="contact-form__error"
              id="contact-email-error"
              role="alert"
            >
              {errors.email}
            </span>
          )}
        </div>

        <div
          className={`contact-form__field contact-form__field--full ${
            errors.subject ? "has-error" : ""
          }`}
        >
          <label htmlFor="contact-subject">Predmet</label>

          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="O čemu želite razgovarati?"
            value={form.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
          />

          {errors.subject && (
            <span
              className="contact-form__error"
              id="contact-subject-error"
              role="alert"
            >
              {errors.subject}
            </span>
          )}
        </div>

        <div
          className={`contact-form__field contact-form__field--full ${
            errors.message ? "has-error" : ""
          }`}
        >
          <label htmlFor="contact-message">Vaša poruka</label>

          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Napišite nam kako vam možemo pomoći..."
            value={form.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
          />

          {errors.message && (
            <span
              className="contact-form__error"
              id="contact-message-error"
              role="alert"
            >
              {errors.message}
            </span>
          )}
        </div>
      </div>

      <div className="contact-form__footer">
        <p>Polja označena u formi potrebno je popuniti prije nastavka.</p>

        <Button type="submit" size="lg">
          PROVJERI PORUKU
        </Button>
      </div>

      {submitted && (
        <div className="contact-form__notice" role="status">
          <span aria-hidden="true">✓</span>

          <div>
            <strong>Podaci su uspješno validirani.</strong>
            <p>
              Forma je spremna za slanje. Slanje poruka još nije povezano sa
              serverskim servisom.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
