# 🌸 Bloom Floral

**Bloom Floral** is a modern, responsive floral e-commerce web application built with React, Tailwind CSS, Firebase Authentication, and a custom Mocki.io product API. Users can browse artisanal bouquets, filter by floral categories, design custom arrangements, manage their shopping cart, and authenticate securely.

🌐 **Live Demo:** [https://bloom-floral-shop.vercel.app/](https://bloom-floral-shop.vercel.app/)

---

## ✨ Key Features

- **Dynamic Product Catalog:** Fetches real-time floral product data (30+ bouquets) from a custom **Mocki.io** REST API.
- **Custom Bouquet Builder:** Interactive builder allowing customers to personalize stem selections, wrapping styles, and arrangements.
- **User Authentication:** Secure sign-up, login, logout, and persistent user sessions powered by **Firebase Authentication**.
- **Client-Side Routing:** Seamless Single-Page Application (SPA) navigation powered by **React Router** (`react-router-dom`) with Vercel SPA rewrite support (`vercel.json`).
- **Persistent Shopping Cart:** Add, update quantities, and remove bouquets with automatic `localStorage` persistence across sessions.
- **Comprehensive Floral Experience:** Includes dedicated pages for **Shop**, **Product Details**, **Custom Bouquet**, **Care Guides**, **About**, **Contact**, **Cart**, and **Checkout**.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React (Vite)
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS v4 & Custom CSS Variables
- **Authentication:** Firebase Auth
- **Data / API:** Custom Mocki.io JSON API
- **Deployment & Hosting:** Vercel

---

## 📂 Project Structure

```text
bloom-floral/
├── public/
│   └── images/              # Product and banner assets
├── src/
│   ├── components/          # Reusable UI components (Header, Footer)
│   ├── css/                 # Page-specific and global stylesheets
│   ├── hooks/               # Custom hooks (useProductsApi, useFirebaseAuth)
│   ├── pages/               # Application views (Home, Shop, Auth, Cart, etc.)
│   ├── App.jsx              # Main application layout and route definitions
│   ├── firebase.js          # Firebase configuration and auth initialization
│   ├── index.css            # Tailwind CSS v4 theme tokens & base styles
│   └── main.jsx             # React DOM entry point with BrowserRouter
├── index.html               # HTML entry point
├── package.json             # Project dependencies and scripts
└── vercel.json              # Vercel SPA routing rewrite configuration
```

---

## 🚀 Getting Started Locally

Follow these steps to run the project on your local machine:

### 1. Clone the Repository
```bash
git clone https://github.com/Beesanjian10/Bloom.git
cd Bloom
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser to view the application.

---

## 🌍 Deployment

This project is deployed on **Vercel** with automatic continuous deployment connected to GitHub. A `vercel.json` rewrite configuration ensures all client-side routes resolve cleanly to `index.html` on page refresh.
