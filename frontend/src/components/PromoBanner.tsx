
import { Link } from "react-router-dom";

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div>
        <span>LIMITED TIME OFFER</span>
        <h2>Make Every Purchase Special!</h2>
        <p>Discover amazing products and exciting deals.</p>

        <Link to="/products" className="promo-button">
          Explore Deals →
        </Link>
      </div>
    </section>
  );
}

export default PromoBanner;
