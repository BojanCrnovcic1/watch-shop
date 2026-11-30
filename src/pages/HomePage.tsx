import { useMemo, useState } from "react";

import type { CatalogFilters, CatalogCategoryId } from "../types/shop";

import FeaturedProducts from "../features/shop/components/FeaturedProducts";
import LimitedModels from "../features/shop/components/LimitedModels";
import ProductGrid from "../features/shop/components/ProductGrid";
import CategoryFilter from "../features/shop/components/CategoryFilter";
import BrandEditorial from "../features/shop/components/BrandEditorial";

import { HERO_INTRO_DATA, MOCK_WATCHES } from "../data/watches";
import { WATCH_CATEGORIES } from "../data/categories";
import { useLocation } from "react-router-dom";

const initialFilters: CatalogFilters = {
  category: "sve",
  minPrice: null,
  maxPrice: null,
  sortBy: "default",
  onlyAvailable: false,
  onlyNew: false,
  onlyLimited: false,
};

const HomePage = () => {
  const [filters, setFilters] = useState<CatalogFilters>(initialFilters);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("sve");
  const location = useLocation();

  const skipHeroAnimation = Boolean(location.state?.skipHeroAnimation);

  // Proizvođači se automatski dobijaju iz mock podataka.
  const brands = useMemo(() => {
    return [...new Set(MOCK_WATCHES.map((watch) => watch.brand))].sort();
  }, []);

  // Izdvojeni noviteti.
  const featuredWatches = useMemo(() => {
    return MOCK_WATCHES.filter((watch) => watch.isNew).slice(0, 4);
  }, []);

  // Limitirani modeli.
  const limitedWatches = useMemo(() => {
    return MOCK_WATCHES.filter((watch) => watch.isLimited);
  }, []);

  // Glavno filtriranje i sortiranje kataloga.
  const filteredWatches = useMemo(() => {
    let result = [...MOCK_WATCHES];

    if (filters.category !== "sve") {
      if (filters.category === "limitirane-serije") {
        result = result.filter((watch) => watch.isLimited);
      } else {
        result = result.filter((watch) => watch.category === filters.category);
      }
    }

    if (selectedBrand !== "sve") {
      result = result.filter((watch) => watch.brand === selectedBrand);
    }

    const query = searchQuery.trim().toLocaleLowerCase();

    if (query) {
      result = result.filter((watch) => {
        const searchableContent = [
          watch.brand,
          watch.name,
          watch.tagline,
          watch.description,
        ]
          .join(" ")
          .toLocaleLowerCase();

        return searchableContent.includes(query);
      });
    }

    if (filters.minPrice !== null) {
      result = result.filter((watch) => watch.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== null) {
      result = result.filter((watch) => watch.price <= filters.maxPrice!);
    }

    if (filters.onlyAvailable) {
      result = result.filter((watch) =>
        watch.variants.some((variant) => variant.stock > 0),
      );
    }

    if (filters.onlyNew) {
      result = result.filter((watch) => watch.isNew);
    }

    if (filters.onlyLimited) {
      result = result.filter((watch) => watch.isLimited);
    }

    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort(
          (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)),
        );
        break;

      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      default:
        break;
    }

    return result;
  }, [filters, selectedBrand, searchQuery]);

  const updateCategory = (category: CatalogCategoryId) => {
    setFilters((previous) => ({
      ...previous,
      category,
      onlyLimited: false,
    }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setSelectedBrand("sve");
    setSearchQuery("");
  };

  const hasActiveFilters =
    filters.category !== "sve" ||
    filters.onlyAvailable ||
    filters.onlyNew ||
    filters.onlyLimited ||
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    selectedBrand !== "sve" ||
    searchQuery.trim() !== "";

  return (
    <main
      className={`home-page ${
        skipHeroAnimation ? "home-page--skip-hero-animation" : ""
      }`}
    >
      {/* HERO */}
      <section className="home-hero">
        <picture className="home-hero__background">
          <source
            media="(max-width: 767px)"
            srcSet="/assets/images/hero/watch-mobile.webp"
          />

          <img
            src="/assets/images/hero/watch.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="home-hero__overlay" />

        <div className="home-container home-hero__container">
          <div className="home-hero__content">
            <span className="home-hero__established">
              {HERO_INTRO_DATA.established}
            </span>

            <span className="home-hero__line" />

            <h1>{HERO_INTRO_DATA.brandName}</h1>

            <p>{HERO_INTRO_DATA.subheadline}</p>

            <a href="#catalog" className="home-hero__cta">
              {HERO_INTRO_DATA.ctaText}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="home-hero__bottom">
          <span>PRECISION // HERITAGE // TIMELESS DESIGN</span>
          <span>SCROLL TO DISCOVER</span>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <FeaturedProducts watches={featuredWatches} />

      {/* MAIN CATALOG */}
      <section className="catalog-section" id="catalog">
        <div className="home-container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              THE ORVÉN COLLECTION
            </span>

            <div className="section-heading__main">
              <h2>
                NAŠA <span>KOLEKCIJA</span>
              </h2>

              <span className="section-heading__number">02 / CATALOG</span>
            </div>

            <p>
              Istražite pažljivo odabrane modele renomiranih proizvođača i
              pronađite sat koji odgovara vašem stilu.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <CategoryFilter
            categories={WATCH_CATEGORIES}
            activeCategory={filters.category}
            onChange={updateCategory}
          />

          {/* SHOP TOOLBAR */}
          <div className="shop-toolbar">
            <div className="shop-toolbar__search">
              <span className="shop-toolbar__search-icon" aria-hidden="true">
                ⌕
              </span>

              <input
                type="search"
                placeholder="Pretražite modele, proizvođače..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-label="Pretraga satova"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="shop-toolbar__clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Obriši pretragu"
                >
                  ×
                </button>
              )}
            </div>

            <div className="shop-toolbar__controls">
              <div className="shop-toolbar__select-wrapper">
                <span className="shop-toolbar__label">PROIZVOĐAČ</span>

                <select
                  value={selectedBrand}
                  onChange={(event) => setSelectedBrand(event.target.value)}
                >
                  <option value="sve">Svi proizvođači</option>

                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="shop-toolbar__select-wrapper">
                <span className="shop-toolbar__label">SORTIRANJE</span>

                <select
                  value={filters.sortBy}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      sortBy: event.target.value as CatalogFilters["sortBy"],
                    }))
                  }
                >
                  <option value="default">Podrazumijevano</option>
                  <option value="newest">Najnovije</option>
                  <option value="price-asc">Cijena: najniža</option>
                  <option value="price-desc">Cijena: najviša</option>
                  <option value="name-asc">Naziv: A–Z</option>
                </select>
              </div>
            </div>

            <div className="shop-toolbar__toggles">
              <label className="shop-toolbar__checkbox">
                <input
                  type="checkbox"
                  checked={filters.onlyNew}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      onlyNew: event.target.checked,
                    }))
                  }
                />
                <span className="shop-toolbar__checkmark" />
                <span>NOVITETI</span>
              </label>

              <label className="shop-toolbar__checkbox">
                <input
                  type="checkbox"
                  checked={filters.onlyAvailable}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      onlyAvailable: event.target.checked,
                    }))
                  }
                />
                <span className="shop-toolbar__checkmark" />
                <span>DOSTUPNO</span>
              </label>

              <label className="shop-toolbar__checkbox">
                <input
                  type="checkbox"
                  checked={filters.onlyLimited}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      onlyLimited: event.target.checked,
                    }))
                  }
                />
                <span className="shop-toolbar__checkmark" />
                <span>LIMITIRANA IZDANJA</span>
              </label>
            </div>
          </div>

          {/* RESULTS */}
          <div className="catalog-results">
            <div className="catalog-results__info">
              <span>
                PRIKAZANO
                <strong> {filteredWatches.length} </strong>
                MODELA
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="catalog-section__reset"
                onClick={resetFilters}
              >
                RESETUJ FILTERE
                <span aria-hidden="true">×</span>
              </button>
            )}
          </div>

          <ProductGrid watches={filteredWatches} />
        </div>
      </section>

      {/* LIMITED EDITIONS */}
      <LimitedModels watches={limitedWatches} />

      {/* BRAND EDITORIAL */}
      <BrandEditorial />
    </main>
  );
};

export default HomePage;
