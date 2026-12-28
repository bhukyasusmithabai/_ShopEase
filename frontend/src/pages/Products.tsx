import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types/Product";
import { getAllProducts } from "../services/ProductService";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))
  ];

  const filteredProducts = [...products]
    .filter(product =>
      `${product.name} ${product.category} ${product.description || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter(product =>
      category === "All" || product.category === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <main className="products-page">
      <section className="products-hero">
        <div>
          <span className="products-eyebrow">SHOP THE COLLECTION</span>
          <h1>Find Your Next Favourite</h1>
          <p>Explore our collection of products, carefully selected for you.</p>
        </div>
        <div className="products-hero-decoration">Shop<span>Ease</span></div>
      </section>

      <section className="products-content">
        <div className="products-section-heading">
          <div>
            <h2>All Products</h2>
            <p>Discover something you'll love.</p>
          </div>
          {!loading && !error && (
            <span className="products-count">
              {filteredProducts.length} products
            </span>
          )}
        </div>

        <div className="products-toolbar">
          <div className="products-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>

          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(item => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Recommended</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {error && <div className="products-error">{error}</div>}

        {loading && (
          <div className="products-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <div className="product-skeleton" key={index}>
                <div className="skeleton-image" />
                <div className="skeleton-line" />
                <div className="skeleton-price" />
                <div className="skeleton-button" />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="products-empty">
                <span>⌕</span>
                <h3>No products found</h3>
                <p>Try another search or category.</p>
                <button onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setSort("default");
                }}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;
