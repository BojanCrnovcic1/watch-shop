import type { Watch } from "../types/watch";

export const HERO_INTRO_DATA = {
  brandName: "ORVÉN",
  established: "// EST. 1928",
  headline: "THE ART OF TIME // PRECIZNOST U POKRETU",
  subheadline:
    "Pažljivo odabrani satovi. Bezvremenski dizajn. Izuzetna preciznost.",
  ctaText: "ENTER // ULAZ",
  backgroundImage: "/assets/images/hero/watch.webp",
  backgroundImageMobile: "/assets/images/hero/watch-mobile.webp",
};

export const WATCH_CATEGORIES = [
  { id: "sve", label: "SVI MODELI" },
  { id: "muški", label: "MUŠKI SATOVI" },
  { id: "ženski", label: "ŽENSKI SATOVI" },
  { id: "limitirane-serije", label: "LIMITIRANE SERIJE" },
  { id: "ronilački", label: "RONILAČKI" },
  { id: "hronografi", label: "HRONOGRAFI" },
] as const;

export const MOCK_WATCHES: Watch[] = [
  // 01 - SEIKO PROSPEX
  {
    id: "w-001",
    slug: "seiko-prospex-spb143",
    brand: "SEIKO",
    name: "PROSPEX SPB143",
    tagline: "DIVER WATCH // AUTOMATIC MOVEMENT // 200M",
    price: 3200,
    category: "ronilački",
    isNew: true,
    description:
      "Inspirisan legendarnim Seiko ronilačkim satovima iz 1965. godine. Prospex SPB143 kombinuje prepoznatljiv crni brojčanik, kućište od nerđajućeg čelika i pouzdani automatski mehanizam. Dizajniran za avanture pod vodom i svakodnevno nošenje.",
    variants: [
      {
        id: "var-001-blk",
        colorName: "Crna",
        hexCode: "#171717",
        sku: "SPB143J1-BLK",
        stock: 4,
        images: [
          "/assets/images/watches/seiko-prospex-spb143/main.webp",
          "/assets/images/watches/seiko-prospex-spb143/side.webp",
          "/assets/images/watches/seiko-prospex-spb143/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "200m / 20 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "40.5 mm",
      caseThickness: "13.2 mm",
      glass: "Safirno staklo",
      movement: "Automatski",
      caliber: "Seiko 6R35",
      powerReserve: "70 sati",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-1",
        author: "Marko K.",
        rating: 5,
        date: "2026-10-14",
        comment:
          "Odličan odnos klasičnog dizajna i modernih performansi. Izrada je zaista na visokom nivou.",
        verifiedPurchase: true,
      },
      {
        id: "rev-2",
        author: "Nikola D.",
        rating: 5,
        date: "2026-09-28",
        comment:
          "Odličan sat za svakodnevno nošenje. Brojčanik izgleda još bolje uživo.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-004", "w-006"],
  },

  // 02 - TISSOT PRX POWERMATIC 80
  {
    id: "w-002",
    slug: "tissot-prx-powermatic-80",
    brand: "TISSOT",
    name: "PRX POWERMATIC 80",
    tagline: "SWISS MADE // AUTOMATIC // 80H POWER RESERVE",
    price: 1650,
    category: "muški",
    isNew: true,
    description:
      "Inspirisan originalnim Tissot dizajnom iz 1978. godine. PRX Powermatic 80 donosi prepoznatljivo integrisano kućište i narukvicu, elegantan plavi waffle brojčanik i automatski švajcarski mehanizam sa rezervom snage od 80 sati.",
    variants: [
      {
        id: "var-002-blu",
        colorName: "Ice Blue",
        hexCode: "#527A9D",
        sku: "T137-407-BLU",
        stock: 5,
        images: [
          "/assets/images/watches/tissot-prx-powermatic-80/main.webp",
          "/assets/images/watches/tissot-prx-powermatic-80/side.webp",
          "/assets/images/watches/tissot-prx-powermatic-80/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "100m / 10 ATM",
      caseMaterial: "Nerđajući čelik 316L",
      caseDiameter: "40 mm",
      caseThickness: "10.9 mm",
      glass: "Safirno staklo",
      movement: "Automatski",
      caliber: "Powermatic 80",
      powerReserve: "80 sati",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-3",
        author: "Stefan V.",
        rating: 5,
        date: "2026-11-02",
        comment:
          "Prepoznatljiv dizajn, odličan mehanizam i savršeno uklapanje narukvice.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-003", "w-007"],
  },

  // 03 - HAMILTON KHAKI FIELD MURPH
  {
    id: "w-003",
    slug: "hamilton-khaki-field-murph-38",
    brand: "HAMILTON",
    name: "KHAKI FIELD MURPH 38",
    tagline: "FIELD WATCH // SWISS AUTOMATIC // CLASSIC DESIGN",
    price: 2200,
    category: "muški",
    description:
      "Hamilton Khaki Field Murph predstavlja spoj vojne inspiracije i bezvremenske elegancije. Minimalistički crni brojčanik, jasni arapski brojevi i kvalitetan kožni kaiš čine ga idealnim izborom za ljubitelje klasičnih satova.",
    variants: [
      {
        id: "var-003-blk",
        colorName: "Black / Leather",
        hexCode: "#171717",
        sku: "H70605731",
        stock: 3,
        images: [
          "/assets/images/watches/hamilton-khaki-murph/main.webp",
          "/assets/images/watches/hamilton-khaki-murph/side.webp",
          "/assets/images/watches/hamilton-khaki-murph/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "100m / 10 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "38 mm",
      caseThickness: "11.1 mm",
      glass: "Safirno staklo",
      movement: "Automatski",
      caliber: "Hamilton H-10",
      powerReserve: "80 sati",
      strapMaterial: "Koža",
    },
    reviews: [
      {
        id: "rev-4",
        author: "Ivan P.",
        rating: 5,
        date: "2026-10-18",
        comment:
          "Jednostavan, elegantan i veoma udoban. Upravo ono što sam tražio.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-002", "w-005"],
  },

  // 04 - LONGINES HYDROCONQUEST
  {
    id: "w-004",
    slug: "longines-hydroconquest",
    brand: "LONGINES",
    name: "HYDROCONQUEST",
    tagline: "DIVER WATCH // SWISS AUTOMATIC // 300M",
    price: 4900,
    category: "ronilački",
    isNew: true,
    description:
      "Longines HydroConquest predstavlja sportski karakter i švajcarsku preciznost. Robusno kućište, keramički bezel i prepoznatljiv crni brojčanik čine ovaj model odličnim izborom za ljubitelje ronilačkih satova.",
    variants: [
      {
        id: "var-004-blk",
        colorName: "Ceramic Black",
        hexCode: "#151515",
        sku: "L37814566",
        stock: 2,
        images: [
          "/assets/images/watches/longines-hydroconquest/main.webp",
          "/assets/images/watches/longines-hydroconquest/side.webp",
          "/assets/images/watches/longines-hydroconquest/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "300m / 30 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "41 mm",
      caseThickness: "11.9 mm",
      glass: "Safirno staklo",
      movement: "Automatski",
      caliber: "Longines L888",
      powerReserve: "72 sata",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-5",
        author: "Aleksandar M.",
        rating: 5,
        date: "2026-11-05",
        comment:
          "Izuzetna završna obrada. Sat izgleda veoma luksuzno i elegantno.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-001", "w-006"],
  },

  // 05 - ORIENT BAMBINO
  {
    id: "w-005",
    slug: "orient-bambino",
    brand: "ORIENT",
    name: "BAMBINO CLASSIC",
    tagline: "DRESS WATCH // AUTOMATIC MOVEMENT // DOMED CRYSTAL",
    price: 650,
    category: "muški",
    description:
      "Orient Bambino je klasik među elegantnim automatskim satovima. Kupolasto staklo, kremasti brojčanik i tanki kožni kaiš stvaraju prepoznatljiv vintage izgled koji nikada ne izlazi iz mode.",
    variants: [
      {
        id: "var-005-crm",
        colorName: "Cream / Brown",
        hexCode: "#E8DCC3",
        sku: "OR-BAMBINO-CRM",
        stock: 6,
        images: [
          "/assets/images/watches/orient-bambino/main.webp",
          "/assets/images/watches/orient-bambino/side.webp",
          "/assets/images/watches/orient-bambino/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "30m / 3 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "38.4 mm",
      caseThickness: "12.5 mm",
      glass: "Mineralno kupolasto staklo",
      movement: "Automatski",
      caliber: "Orient F6724",
      powerReserve: "40 sati",
      strapMaterial: "Prirodna koža",
    },
    reviews: [
      {
        id: "rev-6",
        author: "Miloš R.",
        rating: 5,
        date: "2026-09-19",
        comment:
          "Predivan vintage izgled. Odličan sat za formalne i svakodnevne kombinacije.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-003", "w-007"],
  },

  // 06 - CITIZEN TSUYOSA
  {
    id: "w-006",
    slug: "citizen-tsuyosa",
    brand: "CITIZEN",
    name: "TSUYOSA AUTOMATIC",
    tagline: "AUTOMATIC // INTEGRATED BRACELET // SAPPHIRE CRYSTAL",
    price: 850,
    category: "muški",
    isNew: true,
    description:
      "Citizen Tsuyosa donosi moderan sportski izgled sa integrisanom čeličnom narukvicom i upečatljivim zelenim brojčanikom. Automatski mehanizam i safirno staklo čine ga odličnim izborom za svakodnevnu upotrebu.",
    variants: [
      {
        id: "var-006-grn",
        colorName: "Emerald Green",
        hexCode: "#145A42",
        sku: "NJ0150-81X",
        stock: 4,
        images: [
          "/assets/images/watches/citizen-tsuyosa/main.webp",
          "/assets/images/watches/citizen-tsuyosa/side.webp",
          "/assets/images/watches/citizen-tsuyosa/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "50m / 5 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "40 mm",
      caseThickness: "11.7 mm",
      glass: "Safirno staklo",
      movement: "Automatski",
      caliber: "Citizen 8210",
      powerReserve: "42 sata",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-7",
        author: "Filip S.",
        rating: 5,
        date: "2026-10-25",
        comment:
          "Zeleni brojčanik je fantastičan. Izgleda mnogo skuplje nego što jeste.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-002", "w-004"],
  },

  // 07 - SEIKO PRESAGE COCKTAIL TIME
  {
    id: "w-007",
    slug: "seiko-presage-cocktail-time",
    brand: "SEIKO",
    name: "PRESAGE COCKTAIL TIME",
    tagline: "JAPANESE AUTOMATIC // SUNRAY DIAL // ELEGANCE",
    price: 1100,
    category: "muški",
    description:
      "Inspirisan atmosferom japanskih koktel barova. Seiko Presage Cocktail Time prepoznatljiv je po svom detaljno obrađenom brojčaniku koji reflektuje svjetlost i daje satu poseban karakter.",
    variants: [
      {
        id: "var-007-blu",
        colorName: "Ice Blue",
        hexCode: "#80AFC5",
        sku: "SRPB43J1",
        stock: 3,
        images: [
          "/assets/images/watches/seiko-presage/main.webp",
          "/assets/images/watches/seiko-presage/side.webp",
          "/assets/images/watches/seiko-presage/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "50m / 5 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "40.5 mm",
      caseThickness: "11.8 mm",
      glass: "Hardlex staklo",
      movement: "Automatski",
      caliber: "Seiko 4R35",
      powerReserve: "41 sat",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-8",
        author: "Nemanja T.",
        rating: 5,
        date: "2026-10-09",
        comment:
          "Brojčanik je glavni razlog kupovine. Izgleda nevjerovatno na dnevnom svjetlu.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-002", "w-005"],
  },

  // 08 - TISSOT PRX 35MM
  {
    id: "w-008",
    slug: "tissot-prx-35mm",
    brand: "TISSOT",
    name: "PRX 35MM MOTHER OF PEARL",
    tagline: "SWISS QUARTZ // MOTHER OF PEARL // 35MM",
    price: 1400,
    category: "ženski",
    description:
      "Elegantna interpretacija popularnog PRX dizajna u dimenziji od 35 mm. Sedefni brojčanik reflektuje svjetlost u različitim nijansama, dok integrisana čelična narukvica pruža sofisticiran i moderan izgled.",
    variants: [
      {
        id: "var-008-prl",
        colorName: "Mother of Pearl",
        hexCode: "#EDE9DF",
        sku: "T1372101111100",
        stock: 4,
        images: [
          "/assets/images/watches/tissot-prx-35/main.webp",
          "/assets/images/watches/tissot-prx-35/side.webp",
          "/assets/images/watches/tissot-prx-35/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "100m / 10 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "35 mm",
      caseThickness: "9.6 mm",
      glass: "Safirno staklo",
      movement: "Kvarcni",
      caliber: "Swiss Quartz",
      powerReserve: "Baterija",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-9",
        author: "Jelena M.",
        rating: 5,
        date: "2026-10-29",
        comment:
          "Prelijep sedefni brojčanik i savršena veličina. Veoma elegantan sat.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-007", "w-005"],
  },

  // 09 - CASIO G-SHOCK
  {
    id: "w-009",
    slug: "casio-g-shock-ga2100",
    brand: "CASIO",
    name: "G-SHOCK GA-2100",
    tagline: "CARBON CORE GUARD // ANALOG DIGITAL // 200M",
    price: 350,
    category: "muški",
    description:
      "Casio G-Shock GA-2100 kombinuje izdržljivu konstrukciju sa modernim minimalističkim dizajnom. Prepoznatljivo osmerougaono kućište i Carbon Core Guard tehnologija pružaju odličnu otpornost za aktivan stil života.",
    variants: [
      {
        id: "var-009-blk",
        colorName: "Matte Black",
        hexCode: "#151515",
        sku: "GA-2100-1A1",
        stock: 8,
        images: [
          "/assets/images/watches/casio-ga2100/main.webp",
          "/assets/images/watches/casio-ga2100/side.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "200m / 20 ATM",
      caseMaterial: "Carbon / Resin",
      caseDiameter: "45.4 mm",
      caseThickness: "11.8 mm",
      glass: "Mineralno staklo",
      movement: "Kvarcni / Analog-Digital",
      caliber: "Casio Module 5611",
      powerReserve: "Baterija",
      strapMaterial: "Resin",
    },
    reviews: [
      {
        id: "rev-10",
        author: "Luka B.",
        rating: 5,
        date: "2026-11-10",
        comment: "Odličan svakodnevni sat. Lagani, izdržljiv i veoma udoban.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-001", "w-006"],
  },

  // 10 - OMEGA SEAMASTER AQUA TERRA
  {
    id: "w-010",
    slug: "omega-seamaster-aqua-terra",
    brand: "OMEGA",
    name: "SEAMASTER AQUA TERRA",
    tagline: "SWISS LUXURY // MASTER CHRONOMETER // 150M",
    price: 9800,
    category: "muški",
    isNew: true,
    description:
      "Omega Seamaster Aqua Terra predstavlja spoj vrhunske švajcarske časovničarske tradicije, luksuznog dizajna i izuzetne preciznosti. Prepoznatljiv plavi teak-pattern brojčanik, elegantno čelično kućište i Master Chronometer automatski mehanizam čine ovaj model izborom za ljubitelje vrhunskog urarstva.",
    variants: [
      {
        id: "var-010-blu",
        colorName: "Ocean Blue",
        hexCode: "#173B5A",
        sku: "220.10.38.20.03.001",
        stock: 1,
        images: [
          "/assets/images/watches/omega-seamaster-aqua-terra/main.webp",
          "/assets/images/watches/omega-seamaster-aqua-terra/side.webp",
          "/assets/images/watches/omega-seamaster-aqua-terra/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "150m / 15 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "38 mm",
      caseThickness: "12.3 mm",
      glass: "Safirno staklo",
      movement: "Automatski",
      caliber: "Omega 8800 Co-Axial Master Chronometer",
      powerReserve: "55 sati",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-11",
        author: "Dario M.",
        rating: 5,
        date: "2026-11-12",
        comment:
          "Vrhunska završna obrada i nevjerovatan brojčanik. Sat koji uživo izgleda još impresivnije.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-001", "w-004"],
  },

  // 11 - CASIO EDIFICE EFR-S108D
  {
    id: "w-011",
    slug: "casio-edifice-efr-s108d",
    brand: "CASIO",
    name: "EDIFICE EFR-S108D",
    tagline: "SPORT ELEGANCE // SAPPHIRE CRYSTAL // 100M",
    price: 450,
    category: "muški",
    description:
      "Casio Edifice EFR-S108D kombinuje sportski karakter i elegantan minimalistički dizajn. Tanko čelično kućište, plavi brojčanik i safirno staklo daju mu sofisticiran izgled, dok pouzdani kvarcni mehanizam osigurava preciznost u svakodnevnoj upotrebi.",
    variants: [
      {
        id: "var-011-blu",
        colorName: "Navy Blue",
        hexCode: "#183D63",
        sku: "EFR-S108D-2AV",
        stock: 7,
        images: [
          "/assets/images/watches/casio-edifice-efr-s108d/main.webp",
          "/assets/images/watches/casio-edifice-efr-s108d/side.webp",
          "/assets/images/watches/casio-edifice-efr-s108d/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "100m / 10 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "39.9 mm",
      caseThickness: "7.8 mm",
      glass: "Safirno staklo",
      movement: "Kvarcni",
      caliber: "Casio Quartz",
      powerReserve: "Baterija",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-12",
        author: "Petar S.",
        rating: 5,
        date: "2026-11-15",
        comment:
          "Odličan elegantni sportski sat. Tanak je, udoban i ima veoma lijep brojčanik.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-002", "w-006"],
  },

  // 12 - SEIKO 5 SPORTS
  {
    id: "w-012",
    slug: "seiko-5-sports-srpe53",
    brand: "SEIKO",
    name: "5 SPORTS SRPE53",
    tagline: "JAPANESE AUTOMATIC // SPORT ELEGANCE // BLUE DIAL",
    price: 750,
    category: "muški",
    isNew: true,
    description:
      "Seiko 5 Sports SRPE53 predstavlja spoj sportskog karaktera i svakodnevne elegancije. Prepoznatljiv plavi sunburst brojčanik, čelična narukvica i automatski mehanizam daju mu sofisticiran, ali istovremeno moderan izgled. Idealan je izbor za one koji žele pouzdan automatski sat koji se jednako dobro uklapa u poslovne i casual kombinacije.",
    variants: [
      {
        id: "var-012-blu",
        colorName: "Midnight Blue",
        hexCode: "#244B70",
        sku: "SRPE53K1",
        stock: 5,
        images: [
          "/assets/images/watches/seiko-5-sports-srpe53/main.webp",
          "/assets/images/watches/seiko-5-sports-srpe53/side.webp",
          "/assets/images/watches/seiko-5-sports-srpe53/detail.webp",
        ],
      },
    ],
    specs: {
      waterResistance: "100m / 10 ATM",
      caseMaterial: "Nerđajući čelik",
      caseDiameter: "40 mm",
      caseThickness: "11.5 mm",
      glass: "Hardlex staklo",
      movement: "Automatski",
      caliber: "Seiko 4R36",
      powerReserve: "41 sat",
      strapMaterial: "Nerđajući čelik",
    },
    reviews: [
      {
        id: "rev-13",
        author: "Vladimir P.",
        rating: 5,
        date: "2026-11-18",
        comment:
          "Prelijep plavi brojčanik i odličan svakodnevni sat. Sportski izgled, ali dovoljno elegantan za svaku priliku.",
        verifiedPurchase: true,
      },
    ],
    relatedWatchIds: ["w-001", "w-003"],
  },
];

// Formatiranje cijena: 3.200 KM
export const formatPriceKM = (amount: number): string => {
  return `${amount.toLocaleString("bs-BA")} KM`;
};
