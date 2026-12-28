
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Product } from "../types/Product";
import {
  getWishlist,
  removeFromWishlist,
} from "../services/WishlistService";
import "./Wishlist.css";

function Wishlist() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function loadWishlist() {
    try {
      const data = await getWishlist();
      setProducts(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    loadWishlist();
  }, []);

  async function handleRemove(id: number) {
    try {
      await removeFromWishlist(id);
      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not remove product"
      );
    }
  }

  if (loading) return <p className="wishlist-message">Loading wishlist...</p>;

  return (
    <section className="wishlist-page">
      <div className="wishlist-heading">
        <span>YOUR FAVORITES</span>
        <h1>My Wishlist ♥</h1>
        <p>Your saved products, all in one place.</p>
      </div>

      {error && <p className="wishlist-error">{error}</p>}

      {products.length === 0 ? (
        <div className="empty-wishlist">
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and find them here.</p>
          <Link to="/products">Explore Products</Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {products.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.imageUrl} alt={product.name} />

              <div className="wishlist-info">
                <h3>{product.name}</h3>

                <p>
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <div className="wishlist-actions">
                  <Link to={`/products/${product.id}`}>
                    View Product
                  </Link>

                  <button onClick={() => handleRemove(product.id)}>
                    Remove ♥
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;
