import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Components/Navbar";
import CategoryFilter from "./Components/CategoryFilter";
import ProductCard from "./Components/ProductCard";
import ProductModal from "./Components/ProductModal";
import StatusMessage from "./Components/StatusMessage";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);

  async function fetchProducts() {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch (err) {
      setError(err.message || "Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = ["all", ...new Set(products.map((item) => item.category))];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function handleClearFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        productCount={filteredProducts.length}
      />

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Explore Products
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse electronics, jewelry, and clothing. Click any product for full details.
          </p>
        </div>

        {!loading && !error && (
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}

        {loading && (
          <StatusMessage type="loading" message="Loading products from store..." />
        )}

        {!loading && error && (
          <StatusMessage
            type="error"
            message={error}
            onAction={fetchProducts}
            actionLabel="Try Again"
          />
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <StatusMessage
            type="empty"
            message="Try a different search term or reset your category filter."
            onAction={handleClearFilters}
            actionLabel="Reset Filters"
          />
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;