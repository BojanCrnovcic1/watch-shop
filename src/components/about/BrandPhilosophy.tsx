const philosophyItems = [
  {
    number: "01",
    title: "Preciznost",
    description:
      "Cijenimo funkcionalnost i pažnju prema detaljima. Svaki element treba da ima svoju svrhu.",
  },
  {
    number: "02",
    title: "Bezvremenski dizajn",
    description:
      "Estetika koja ne prati slijepo trendove, već zadržava karakter i nakon mnogo godina.",
  },
  {
    number: "03",
    title: "Individualnost",
    description:
      "Sat je lični izbor. Vjerujemo u modele koji odražavaju karakter, ukus i način života.",
  },
  {
    number: "04",
    title: "Pažljiv izbor",
    description:
      "Kolekciju gradimo oko modela koji imaju prepoznatljiv dizajn, kvalitet i jasnu namjenu.",
  },
];

export default function BrandPhilosophy() {
  return (
    <section className="brand-philosophy">
      <div className="brand-philosophy__container">
        <div className="brand-philosophy__header">
          <span className="section-eyebrow">WHAT DEFINES US</span>

          <h2>
            Naša filozofija
            <br />u svakom detalju.
          </h2>

          <p>
            Četiri principa predstavljaju osnovu našeg pristupa dizajnu, izboru
            i predstavljanju satova.
          </p>
        </div>

        <div className="brand-philosophy__grid">
          {philosophyItems.map((item) => (
            <article className="brand-philosophy__item" key={item.number}>
              <span className="brand-philosophy__number">{item.number}</span>

              <div className="brand-philosophy__item-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="brand-philosophy__decoration" aria-hidden="true">
                +
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
