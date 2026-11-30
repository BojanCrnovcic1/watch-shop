import { Link } from "react-router-dom";

import StorySection from "../components/about/StorySection";
import BrandPhilosophy from "../components/about/BrandPhilosophy";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero__background">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/assets/images/about/orven-about-hero-mobile.webp"
              type="image/webp"
            />

            <img
              src="/assets/images/about/orven-about-hero.webp"
              alt=""
              aria-hidden="true"
            />
          </picture>
        </div>

        <div className="about-hero__content">
          <span className="about-hero__eyebrow">
            THE ART OF TIMELESS DESIGN
          </span>

          <h1>
            Vrijeme je više
            <br />
            od trenutka.
          </h1>

          <p>
            ORVÉN predstavlja spoj preciznosti, karaktera i bezvremenske
            estetike. Kreiran za one koji cijene detalje i razumiju vrijednost
            svakog trenutka.
          </p>

          <Link to="/shop" className="about-hero__link">
            OTKRIJTE KOLEKCIJU
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="about-hero__bottom">
          <span>OUR IDENTITY</span>
          <span>01 — THE BRAND</span>
        </div>
      </section>

      <StorySection />

      <BrandPhilosophy />

      <section className="about-cta">
        <div className="about-cta__content">
          <span className="about-cta__eyebrow">DISCOVER ORVÉN</span>

          <h2>
            Pronađite sat koji
            <br />
            govori o vama.
          </h2>

          <p>
            Istražite kolekciju pažljivo odabranih modela i pronađite dizajn
            koji odgovara vašem karakteru.
          </p>

          <Link to="/shop" className="about-cta__link">
            ISTRAŽITE KOLEKCIJU
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
