import { useState, useMemo } from "react";

export const OCCASIONS = [
  {
    value: "Romance & Anniversaries",
    image: "/images/bouquet-08-red-classic-large.jpg",
    desc: "Deep, passionate hues and velvety textures designed to sweep them off their feet.",
  },
  {
    value: "Joyful Celebration",
    image: "/images/bouquet-04-yellow-sunny-large.jpg",
    desc: "Brimming with bright energy, cheerful palettes, and exuberant life for milestones.",
  },
  {
    value: "Sympathy & Grace",
    image: "/images/bouquet-06-white-bridal-large.jpg",
    desc: "Serene, comforting whites and soft ivories offering quiet elegance and solace.",
  },
  {
    value: "Everyday Elegance",
    image: "/images/bouquet-22-peach-soft-large.jpg",
    desc: "Effortless style to elevate home sanctuaries and bring natural calm indoors.",
  },
];

export const FLOWERS = [
  { value: "Garden Roses", subtitle: "Classic & Lush", image: "/images/bouquet-02-pink-romantic-medium.jpg" },
  { value: "Peonies", subtitle: "Voluptuous & Soft", image: "/images/bouquet-03-burgundy-moody-large.jpg" },
  { value: "French Tulips", subtitle: "Graceful & Tall", image: "/images/bouquet-05-pastel-airy-medium.jpg" },
  { value: "Ranunculus", subtitle: "Textured & Intricate", image: "/images/bouquet-14-coral-romantic-large.jpg" },
  { value: "Hydrangeas", subtitle: "Cloud-like & Full", image: "/images/bouquet-10-blue-serene-large.jpg" },
];

export const PALETTES = [
  {
    value: "Blush & Ivory",
    title: "Blush & Ivory",
    desc: "Soft romantic whispers of pink and clean porcelain tones.",
    swatchClass: "swatch-blush",
    dotClass: "dot-blush",
    previewImage: "/images/bouquet-02-pink-romantic-medium.jpg",
  },
  {
    value: "Deep Berry & Burgundy",
    title: "Deep Berry",
    desc: "Dramatic wine tones, plum, and rich velvety cabernet accents.",
    swatchClass: "swatch-berry",
    dotClass: "dot-berry",
    previewImage: "/images/bouquet-03-burgundy-moody-large.jpg",
  },
  {
    value: "Sunshine & Peach",
    title: "Sunshine & Peach",
    desc: "Warm golden hour radiance with apricot and buttercream.",
    swatchClass: "swatch-sunshine",
    dotClass: "dot-sunshine",
    previewImage: "/images/bouquet-04-yellow-sunny-large.jpg",
  },
  {
    value: "Botanical Sage & White",
    title: "Sage & White",
    desc: "Organic eucalyptus foliage paired with pristine garden whites.",
    swatchClass: "swatch-sage",
    dotClass: "dot-sage",
    previewImage: "/images/bouquet-15-green-botanical-large.jpg",
  },
  {
    value: "Atelier Noir",
    title: "Atelier Noir",
    desc: "Moody contrast with midnight foliage and striking pink blooms.",
    swatchClass: "swatch-noir",
    dotClass: "dot-noir",
    previewImage: "/images/bouquet-17-purple-dramatic-large.jpg",
  },
];

export const VESSELS = [
  {
    value: "Artisan Ribbed Glass Vase",
    title: "Artisan Ribbed Glass Vase",
    desc: "Heavy recycled glassware crafted to showcase stems from root to blossom (+ $22.00)",
    actionLabel: "Select Vessel",
    extraPrice: 22,
    image: "/images/bouquet-11-white-modern-medium.jpg",
  },
  {
    value: "Matte Cream Ceramic Urn",
    title: "Matte Cream Ceramic Urn",
    desc: "Studio-thrown ceramic vessel with a soft eggshell glaze for timeless composure (+ $35.00)",
    actionLabel: "Select Vessel",
    extraPrice: 35,
    image: "/images/bouquet-25-ivory-earthy-medium.jpg",
  },
  {
    value: "Signature Kraft Paper & Silk Ribbon",
    title: "Artisanal Wrap & Silk Ribbon",
    desc: "Hand-tied in French kraft paper and finished with our signature berry satin ribbon (Included)",
    actionLabel: "Select Wrap",
    extraPrice: 0,
    image: "/images/bouquet-21-blush-boho-large.jpg",
  },
];

const STEP_TITLES = {
  1: "Step 1: Choose Occasion & Mood",
  2: "Step 2: Select Up to 3 Hero Flowers",
  3: "Step 3: Pick Your Color Palette",
  4: "Step 4: Select Finishing Vessel & Note",
};

const BASE_BOUQUET_PRICE = 73.0; // $73 + $22 default glass vase = $95.00

export function useCustomBouquet(cart = [], updateCart) {
  const [activeStep, setActiveStep] = useState(1);
  const [occasion, setOccasion] = useState(OCCASIONS[0].value);
  const [selectedFlowers, setSelectedFlowers] = useState(["Garden Roses"]);
  const [palette, setPalette] = useState(PALETTES[0].value);
  const [vessel, setVessel] = useState(VESSELS[0].value);
  const [cardNote, setCardNote] = useState("");
  const [limitWarning, setLimitWarning] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const toggleFlower = (flowerName) => {
    setSelectedFlowers((prev) => {
      if (prev.includes(flowerName)) {
        // Keep at least 1 flower selected
        if (prev.length === 1) return prev;
        setLimitWarning(false);
        return prev.filter((item) => item !== flowerName);
      }
      if (prev.length >= 3) {
        setLimitWarning(true);
        setTimeout(() => setLimitWarning(false), 2200);
        return prev;
      }
      setLimitWarning(false);
      return [...prev, flowerName];
    });
  };

  const selectedVesselObj = useMemo(
    () => VESSELS.find((v) => v.value === vessel) || VESSELS[0],
    [vessel]
  );

  const selectedPaletteObj = useMemo(
    () => PALETTES.find((p) => p.value === palette) || PALETTES[0],
    [palette]
  );

  const totalPrice = BASE_BOUQUET_PRICE + selectedVesselObj.extraPrice;
  const progressPercent = (activeStep / 4) * 100;
  const stepSubtitle = STEP_TITLES[activeStep];

  const handleAddCustomBouquet = (e) => {
    if (e) e.preventDefault();
    if (!updateCart) return;

    const customName = `Custom ${palette} Bouquet (${selectedFlowers.join(", ")})`;
    const customId = `custom-${Date.now()}`;

    const newItem = {
      id: customId,
      name: customName,
      price: totalPrice,
      image: selectedPaletteObj.previewImage,
      quantity: 1,
      details: {
        occasion,
        flowers: selectedFlowers,
        palette,
        vessel,
        cardNote: cardNote.trim(),
      },
    };

    updateCart([...cart, newItem]);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  return {
    activeStep,
    setActiveStep,
    stepSubtitle,
    progressPercent,
    occasion,
    setOccasion,
    selectedFlowers,
    toggleFlower,
    limitWarning,
    palette,
    setPalette,
    vessel,
    setVessel,
    cardNote,
    setCardNote,
    totalPrice,
    isAdded,
    handleAddCustomBouquet,
  };
}