export interface FaqItem {
  id: string;
  category: "dostava" | "garancija" | "proizvod" | "servis";
  question: string;
  answer: string;
}

export const MOCK_FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "dostava",
    question: "Kako je osigurana dostava skupocenih satova?",
    answer:
      "Sve pošiljke brenda CHRONOS šalju se preko specijalizovanih osiguranih kurirskih službi. Svaki paket je osiguran na punu maloprodajnu vrednost sata i zahteva lični potpis i identifikaciju prilikom preuzimanja.",
  },
  {
    id: "faq-2",
    category: "garancija",
    question: "Da li satovi imaju internacionalnu garanciju?",
    answer:
      "Da. Svi satovi dolaze sa zvaničnom fabričkom garancijom u trajanju od 2 do 5 godina (u zavisnosti od modela), uz originalnu karticu autentičnosti i serijski broj upisan u našu bazu.",
  },
  {
    id: "faq-3",
    category: "proizvod",
    question: "Mogu li da vidim sat uživo pre kupovine?",
    answer:
      'Apsolutno. Putem opcije "Rezerviši termin u butiku" na stranici svakog sata možete zakazati privatno razgledanje i probu željenog modela u našem salonu uz prisustvo časovničara.',
  },
  {
    id: "faq-4",
    category: "servis",
    question: "Koliko često je potreban servis automatskog mehanizma?",
    answer:
      "Za mehaničke i automatske satove preporučujemo generalni servis na svakih 4 do 5 godina, kako bi se zamenila ulja u mehanizmu i očuvala visoka preciznost rada.",
  },
];
