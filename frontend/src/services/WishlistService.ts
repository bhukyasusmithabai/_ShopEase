
import type { Product } from "../types/Product";

const API_URL = "https://shopease-backend-1ois.onrender.com/api/wishlist";

// Share one request between all product cards.
let wishlistPromise: Promise<Product[]> | null = null;

function getHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export function getWishlist(): Promise<Product[]> {
  if (!wishlistPromise) {
    wishlistPromise = fetch(API_URL, {
      headers: getHeaders(),
    })
      .then(async response => {
        if (!response.ok) {
          throw new Error("Failed to load wishlist");
        }
        return response.json();
      })
      .catch(error => {
        wishlistPromise = null;
        throw error;
      });
  }

  return wishlistPromise;
}

export async function addToWishlist(productId: number) {
  const response = await fetch(`${API_URL}/${productId}`, {
    method: "POST",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Could not add product to wishlist");
  }

  wishlistPromise = null;
  return response.json();
}

export async function removeFromWishlist(productId: number) {
  const response = await fetch(`${API_URL}/${productId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Could not remove product from wishlist");
  }

  wishlistPromise = null;
  return response.json();
}
