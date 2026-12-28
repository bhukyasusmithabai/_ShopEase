
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-label">
          WELCOME TO SHOPEASE
        </span>

        <h1>
          Discover Your <span>Style.</span>
        </h1>

        <p>
          Explore electronics, fashion, beauty and
          lifestyle products — all in one place.
        </p>

        <Link to="/products" className="hero-button">
          Shop Now →
        </Link>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900"
          alt="Shopping products"
        />
      </div>
    </section>
  );
}

export default HeroSection;
