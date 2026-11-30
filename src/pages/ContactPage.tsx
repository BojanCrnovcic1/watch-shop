import ContactForm from "../components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero__container">
          <span className="section-eyebrow">GET IN TOUCH</span>

          <h1>
            Razgovarajmo
            <br />o vremenu.
          </h1>

          <p>
            Imate pitanje o našoj kolekciji ili vam je potrebna dodatna
            informacija? Tu smo da vam pomognemo.
          </p>

          <div className="contact-hero__decoration" aria-hidden="true">
            <span>O</span>
          </div>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-content__container">
          <div className="contact-content__intro">
            <span className="section-eyebrow">CONTACT ORVÉN</span>

            <h2>
              Svaki dobar razgovor
              <br />
              počinje pitanjem.
            </h2>

            <p>
              Bez obzira na to da li istražujete našu kolekciju, tražite
              informacije o određenom modelu ili imate sugestiju, možete nam
              ostaviti poruku putem forme.
            </p>

            <div className="contact-content__note">
              <span className="contact-content__note-line" />
              <span>WE VALUE EVERY DETAIL.</span>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
