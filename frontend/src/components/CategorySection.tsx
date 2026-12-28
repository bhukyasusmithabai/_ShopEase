
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
    category: "electronics"
  },
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
    category: "fashion"
  },
  {
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    category: "beauty"
  },
  {
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
    category: "home"
  }
];

function CategorySection() {
  return (
    <section className="category-section">
      <div className="section-heading">
        <div>
          <span className="section-label">EXPLORE</span>
          <h2>Shop by Categories</h2>
        </div>

        <Link to="/products">View All →</Link>
      </div>

      <div className="category-grid">
        {categories.map((item) => (
          <Link
            to={`/products?category=${item.category}`}
            className="category-card"
            key={item.category}
          >
            <img src={item.image} alt={item.name} />
            <div className="category-overlay">
              <h3>{item.name}</h3>
              <span>Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
