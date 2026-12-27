import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { SlidersHorizontal, LayoutGrid, List, Search, X } from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import ProductGrid from "../../components/ProductGrid.jsx";
import useProducts from "../../hooks/useProducts.js";
import "./ShopPage.css";

export default function ShopPage() {
  const { products, loading, error } = useProducts();
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState("All products");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState(params.get("search") || "");
  const [maxPrice, setMaxPrice] = useState(2500);
  const [view, setView] = useState("grid");
  const selectedBrand = params.get("brand");

  const filters = useMemo(
    () => [
      "All products",
      ...new Set(products.map((product) => product.category)),
    ],
    [products],
  );

  const shown = useMemo(() => {
    let result = products.filter(
      (p) =>
        (category === "All products" ||
          p.category.toLowerCase() === category.toLowerCase()) &&
        p.price <= maxPrice &&
        (!selectedBrand ||
          p.brand.toLowerCase() === selectedBrand.toLowerCase()) &&
        (!search ||
          `${p.name} ${p.brand} ${p.category}`
            .toLowerCase()
            .includes(search.toLowerCase())),
    );
    if (sort === "price-low")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "top-rated")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [products, category, maxPrice, search, selectedBrand, sort]);

  if (loading) {
    return <p className="wrap">Loading products...</p>;
  }

  if (error) {
    return (
      <p className="wrap">
        We could not load the products. Please try again.
      </p>
    );
  }

  return (
    <div className="shop-page">
      <PageHero
        title="The good stuff."
        description="Find the things that fit your life. Thoughtfully picked, easy to love."
        compact
      />
      <div className="wrap shop-layout">
        <aside className="shop-sidebar">
          <div className="shop-sidebar-head">
            <h2>Filters</h2>
            <button
              onClick={() => {
                setCategory("All products");
                setMaxPrice(2500);
                setSearch("");
                setParams({});
              }}
            >
              Clear all
            </button>
          </div>
          <div className="filter-block">
            <h3>Departments</h3>
            {filters.map((item) => (
              <button
                className={`filter-category ${category === item ? "is-selected" : ""}`}
                key={item}
                onClick={() => setCategory(item)}
              >
                <span>{item}</span>
                <span>
                  {item === "All products"
                    ? products.length
                    : products.filter(
                        (p) => p.category.toLowerCase() === item.toLowerCase(),
                      ).length}
                </span>
              </button>
            ))}
          </div>
          <div className="filter-block">
            <h3>Price range</h3>
            <div className="price-range-label">
              <span>$0</span>
              <strong>Up to ${maxPrice}</strong>
            </div>
            <input
              type="range"
              min="25"
              max="2500"
              step="25"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <div className="range-values">
              <span>$25</span>
              <span>$2,500+</span>
            </div>
          </div>
          <div className="filter-block filter-tip">
            <span>✦</span>
            <p>Not sure where to start? Our team can help you find your fit.</p>
            <Link to="/contact">Talk to a human →</Link>
          </div>
        </aside>
        <div className="shop-results">
          <div className="shop-toolbar">
            <div>
              <span className="shop-result-count">{shown.length} finds</span>
              {selectedBrand && (
                <button
                  className="active-filter-chip"
                  onClick={() => {
                    const nextParams = {};
                    if (search) nextParams.search = search;
                    setParams(nextParams);
                  }}
                >
                  {selectedBrand} <X size={12} />
                </button>
              )}
            </div>
            <div className="shop-toolbar-controls">
              <label className="shop-search">
                <Search size={15} />
                <input
                  placeholder="Search everything..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              <label className="sort-select">
                Sort by{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="top-rated">Top rated</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
              </label>
              <button
                className={`shop-view-button ${view === "grid" ? "active" : ""}`}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                className={`shop-view-button ${view === "list" ? "active" : ""}`}
                aria-label="List view"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
              >
                <List size={16} />
              </button>
            </div>
          </div>
          <label className="shop-mobile-filter">
            <SlidersHorizontal size={15} />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {filters.map((filter) => (
                <option key={filter}>{filter}</option>
              ))}
            </select>
            <span>{shown.length} items</span>
          </label>
          <div className={view === "list" ? "shop-results--list" : ""}>
            {shown.length ? (
              <ProductGrid products={shown} />
            ) : (
              <div className="empty-products">
                <span>⌕</span>
                <h2>No matches just yet</h2>
                <p>Try adjusting your filters or searching for something else.</p>
                <button
                  className="button button--primary"
                  onClick={() => {
                    setCategory("All products");
                    setMaxPrice(2500);
                    setSearch("");
                    setParams({});
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}