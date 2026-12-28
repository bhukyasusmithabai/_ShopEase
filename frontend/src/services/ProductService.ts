
import type { Product } from "../types/Product";

const API_URL = "https://shopease-backend-1ois.onrender.com/api/products";

let cachedProducts: Product[] | null = null;
let productsPromise: Promise<Product[]> | null = null;

export async function getAllProducts(
  forceRefresh = false
): Promise<Product[]> {
  if (forceRefresh) {
    cachedProducts = null;
    productsPromise = null;
  }

  if (cachedProducts) {
    return cachedProducts;
  }

  if (productsPromise) {
    return productsPromise;
  }

  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login to view products.");
  }

  productsPromise = fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
    .then(async response => {
      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Session expired. Please login again."
            : `Failed to fetch products (${response.status})`
        );
      }

      return response.json();
    })
    .then((products: Product[]) => {
      cachedProducts = products;
      return products;
    })
    .catch(error => {
      productsPromise = null;
      throw error;
    });

  return productsPromise;
}

export function clearProductCache(): void {
  cachedProducts = null;
  productsPromise = null;
}

export async function deleteProduct(id: number): Promise<boolean> {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete product (${response.status})`);
  }

  clearProductCache();

  return true;
}
