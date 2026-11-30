export default function StorySection() {
  return (
    <section className="story-section">
      <div className="story-section__container">
        <div className="story-section__intro">
          <span className="section-eyebrow">OUR STORY</span>

          <h2>
            Dizajn koji
            <br />
            nadilazi vrijeme.
          </h2>
        </div>

        <div className="story-section__content">
          <div className="story-section__visual">
            <div className="story-section__visual-frame">
              <div className="story-section__visual-mark">
                <span>O</span>
              </div>

              <span className="story-section__visual-caption">
                ORVÉN — EST. 2026
              </span>
            </div>
          </div>

          <div className="story-section__text">
            <span className="story-section__number">01 / THE BEGINNING</span>

            <h3>
              Svaki detalj
              <br />
              ima svoju svrhu.
            </h3>

            <p>
              ORVÉN je nastao iz ideje da sat nije samo instrument za mjerenje
              vremena. On je detalj koji prati svakodnevicu, upotpunjuje lični
              stil i postaje dio priče svog vlasnika.
            </p>

            <p>
              Vjerujemo da prava elegancija ne zahtijeva pretjerivanje. Ona se
              prepoznaje u proporcijama, materijalima, završnoj obradi i pažnji
              posvećenoj svakom detalju.
            </p>

            <p>
              Zato naš pristup počiva na pažljivo odabranom dizajnu,
              funkcionalnosti i estetici koja ne zavisi od prolaznih trendova.
            </p>

            <span className="story-section__signature">
              TIMELESS BY DESIGN.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
