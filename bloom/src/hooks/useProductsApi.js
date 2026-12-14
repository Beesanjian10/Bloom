import { useState, useEffect } from "react";
import { PRODUCTS as FALLBACK_PRODUCTS } from "../data/products";

const MOCKI_PRODUCTS_URL = "https://mocki.io/v1/70e0937d-4166-44b3-9291-2caa73ebc579";

export function useProductsApi() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        const response = await fetch(MOCKI_PRODUCTS_URL);
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();

        if (isMounted && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (MOCKI_PRODUCTS_URL !== "PASTE_YOUR_MOCKI_URL_HERE") {
      fetchProducts();
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, []);

  return { products, loading, error };
}