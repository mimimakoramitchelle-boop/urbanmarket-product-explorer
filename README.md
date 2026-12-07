# UrbanMarket — Product Explorer

A responsive React JS online store application built with Vite, Tailwind CSS, and Axios. It fetches live product data from the Fake Store API and lets users search products, filter by category, and view detailed product information in a modal.

## Features
- Fetches live products from `https://fakestoreapi.com/products` using Axios (`async/await`)
- Displays product images, titles, categories, prices, and descriptions
- Real-time search bar to find products by name
- Dynamic category filter buttons generated from the API data
- Clickable product cards that open a detailed modal with full description and customer ratings
- Conditional rendering for loading spinner, API error state with retry button, and empty search results
- Responsive layout built with Tailwind CSS

## Tech Stack
- React JS (Functional Components, Props, `useState`, `useEffect`)
- Axios
- Vite
- Tailwind CSS

## Project Structure
```text
rich-app/
├── index.html
├── README.md
└── src/
    ├── components/
    │   ├── CategoryFilter.jsx
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductModal.jsx
    │   └── StatusMessage.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx