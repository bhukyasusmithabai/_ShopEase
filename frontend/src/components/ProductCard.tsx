
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types/Product";
import { useCart } from "../context/CartContext";

import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../services/WishlistService";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [isFavorite, setIsFavorite] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("token")) return;

    getWishlist()
      .then(items => {
        setIsFavorite(
          items.some(item => item.id === product.id)
        );
      })
      .catch(() => {});
  }, [product.id]);

  async function toggleWishlist() {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    if (isUpdating) return;

    // Update the heart immediately.
    const previousState = isFavorite;
    setIsFavorite(!previousState);
    setIsUpdating(true);

    try {
      if (previousState) {
        await removeFromWishlist(product.id);
      } else {
        await addToWishlist(product.id);
      }
    } catch (error) {
      // Restore previous state if backend update fails.
      setIsFavorite(previousState);

      alert(
        error instanceof Error
          ? error.message
          : "Wishlist operation failed"
      );
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.imageUrl} alt={product.name} />

        <button
          type="button"
          className={`wishlist-heart ${isFavorite ? "active" : ""}`}
          onClick={toggleWishlist}
          disabled={isUpdating}
          aria-label="Toggle wishlist"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <div className="product-actions">
          <button
            type="button"
            className="view-details-btn"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            View Details
          </button>

          <button
            type="button"
            className="add-cart-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
