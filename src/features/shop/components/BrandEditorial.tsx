import { Link } from "react-router-dom";

const BrandEditorial = () => {
  return (
    <section className="brand-editorial">
      <div className="brand-editorial__image" />

      <div className="brand-editorial__overlay" />

      <div className="brand-editorial__content">
        <span className="section-eyebrow">THE ART OF TIME</span>

        <h2>
          VRIJEME JE
          <br />
          <span>VIŠE OD TRENUTKA.</span>
        </h2>

        <p>
          Vjerujemo da pravi časovnik nije samo instrument za mjerenje vremena.
          On predstavlja karakter, preciznost i stil koji prevazilaze prolazne
          trendove.
        </p>

        <Link to="/about" className="brand-editorial__link">
          OTKRIJTE ORVÉN
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
};

export default BrandEditorial;
