import { useState } from "react";
import { MOCK_FAQ_ITEMS } from "../data/faqData";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("sve");
  const [openId, setOpenId] = useState<string | null>(null);

  const filteredFaq =
    activeCategory === "sve"
      ? MOCK_FAQ_ITEMS
      : MOCK_FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="faq-page">
      <div className="faq-page__header">
        <h1 className="faq-page__title">ČESTO POSTAVLJANA PITANJA</h1>
        <p className="faq-page__subtitle">
          Sve što treba da znate o kupovini, garanciji i održavanju.
        </p>
      </div>

      <div className="faq-categories">
        {["sve", "dostava", "garancija", "proizvod", "servis"].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`faq-categories__btn ${activeCategory === cat ? "is-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="faq-list">
        {filteredFaq.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`faq-item ${isOpen ? "is-open" : ""}`}
            >
              <button
                type="button"
                className="faq-item__question"
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.question}</span>
                <span className="faq-item__icon">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="faq-item__answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
