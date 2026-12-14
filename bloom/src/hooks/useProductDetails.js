import { useState, useEffect, useMemo } from "react";

export const SIZE_OPTIONS = [
  { id: "Standard", label: "Standard", sub: "Shown (14 stems)", extraPrice: 0 },
  { id: "Deluxe", label: "Deluxe", sub: "+$25.00 (20 stems)", extraPrice: 25 },
  { id: "Grand", label: "Grand", sub: "+$50.00 (28 stems)", extraPrice: 50 },
];

export function useProductDetails(product, allProducts, cart = [], updateCart) {
  const galleryImages = useMemo(() => {
    if (product?.gallery?.length) return product.gallery;
    return [
      product.image,
      "/images/bouquet-05-pastel-airy-medium.jpg",
      "/images/bouquet-21-blush-boho-large.jpg",
      "/images/bouquet-30-mauve-vintage-medium.jpg",
    ];
  }, [product]);

  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [isAdded, setIsAdded] = useState(false);

  // Reset selections whenever the user navigates to a different bouquet
  useEffect(() => {
    setActiveImage(galleryImages[0]);
    setSelectedSize(SIZE_OPTIONS[0]);
    setQuantity(1);
    setActiveTab("description");
    setIsAdded(false);
  }, [product, galleryImages]);

  const currentPrice = (product.price || 0) + selectedSize.extraPrice;

  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));
  const increaseQty = () => setQuantity((q) => q + 1);

  const addConfiguredToCart = () => {
    if (!updateCart) return;

    // Include size in ID & name if upgraded so Standard vs Deluxe are distinct in Cart
    const cartItemId =
      selectedSize.id === "Standard"
        ? String(product.id)
        : `${product.id}-${selectedSize.id.toLowerCase()}`;

    const cartItemName =
      selectedSize.id === "Standard"
        ? product.name
        : `${product.name} (${selectedSize.label})`;

    const existingIndex = cart.findIndex(
      (item) => String(item.id) === cartItemId
    );

    let updatedCart;
    if (existingIndex > -1) {
      updatedCart = cart.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        {
          id: cartItemId,
          name: cartItemName,
          price: currentPrice,
          image: product.image,
          quantity: quantity,
        },
      ];
    }

    updateCart(updatedCart);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  // Pick 4 other bouquets for "You May Also Like"
  const relatedProducts = useMemo(() => {
    const others = allProducts.filter((item) => item.id !== product.id);
    const sameCategory = others.filter(
      (item) => item.filterCategory === product.filterCategory
    );
    const pool = [...sameCategory, ...others.filter((item) => item.filterCategory !== product.filterCategory)];
    return pool.slice(0, 4);
  }, [allProducts, product]);

  return {
    galleryImages,
    activeImage,
    setActiveImage,
    selectedSize,
    setSelectedSize,
    currentPrice,
    quantity,
    decreaseQty,
    increaseQty,
    isWishlisted,
    setIsWishlisted,
    activeTab,
    setActiveTab,
    isAdded,
    addConfiguredToCart,
    relatedProducts,
  };
}