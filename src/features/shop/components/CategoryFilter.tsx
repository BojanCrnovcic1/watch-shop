import type { CatalogCategoryId, WatchCategory } from "../../../types/shop";

interface CategoryFilterProps {
  categories: readonly WatchCategory[];
  activeCategory: CatalogCategoryId;
  onChange: (category: CatalogCategoryId) => void;
}

const CategoryFilter = ({
  categories,
  activeCategory,
  onChange,
}: CategoryFilterProps) => {
  return (
    <div
      className="category-filter"
      role="group"
      aria-label="Filtriranje po kategorijama"
    >
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`category-filter__item ${
            activeCategory === category.id
              ? "category-filter__item--active"
              : ""
          }`}
          onClick={() => onChange(category.id)}
          aria-pressed={activeCategory === category.id}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
