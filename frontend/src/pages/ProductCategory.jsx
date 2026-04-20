import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SummaryApi from "../comman";
import { ShowSingleProduct } from "../components/showSingleProduct";

export const ProductCategoryAll = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const selectedFromUrl = queryParams.getAll("category");

  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(
    Object.fromEntries(selectedFromUrl.map(cat => [cat, true]))
  );
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState("");

  // 🔥 Fetch categories
  const fetchCategories = async () => {
    const res = await fetch(SummaryApi.getCategortName.url);
    const data = await res.json();
    setCategories(data.data);
  };

  // 🔥 Fetch products (single + filter दोनों handle करेगा)
  const fetchProducts = async (categoryList) => {
    const res = await fetch(SummaryApi.filterProduct.url, {
      method: SummaryApi.filterProduct.method,
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ category: categoryList }),
    });

    const data = await res.json();
    setProducts(data.data);
  };

  // 🔥 Handle checkbox
  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;

    const updated = {
      ...selectedCategories,
      [value]: checked,
    };

    setSelectedCategories(updated);
  };

  // 🔥 Update URL + fetch data
  useEffect(() => {
    const selected = Object.keys(selectedCategories).filter(
      key => selectedCategories[key]
    );

    fetchProducts(selected);

    const query = selected.map(c => `category=${c}`).join("&");
    navigate(`/product-category?${query}`);
  }, [selectedCategories]);

  // 🔥 Sort logic (no mutation)
  useEffect(() => {
    if (sortBy === "asc") {
      setProducts(prev => [...prev].sort((a, b) => a.sellingPrice - b.sellingPrice));
    } else if (sortBy === "dsc") {
      setProducts(prev => [...prev].sort((a, b) => b.sellingPrice - a.sellingPrice));
    }
  }, [sortBy]);

  useEffect(() => {
    fetchCategories();
    fetchProducts(selectedFromUrl);
  }, []);

  return (
   <div className="container mx-auto p-4">
  <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">

    {/* LEFT PANEL */}
    <div className="bg-white p-5 rounded-2xl shadow-lg border">

      {/* 🔥 SORT */}
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Sort By
      </h3>

      <div className="space-y-2">
        <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
          <input
            type="radio"
            value="asc"
            checked={sortBy === "asc"}
            onChange={(e) => setSortBy(e.target.value)}
            className="accent-blue-500"
          />
          <span className="text-sm text-gray-700">
            Price: Low → High
          </span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
          <input
            type="radio"
            value="dsc"
            checked={sortBy === "dsc"}
            onChange={(e) => setSortBy(e.target.value)}
            className="accent-blue-500"
          />
          <span className="text-sm text-gray-700">
            Price: High → Low
          </span>
        </label>
      </div>

      {/* 🔥 FILTER */}
      <h3 className="text-lg font-semibold mt-6 mb-3 text-gray-800">
        Filter by Category
      </h3>

      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
        {categories.map((cat) => (
          <label
            key={cat}
            className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg"
          >
            <input
              type="checkbox"
              value={cat}
              checked={selectedCategories[cat] || false}
              onChange={handleCategoryChange}
              className="accent-green-500"
            />
            <span className="text-sm text-gray-700">{cat}</span>
          </label>
        ))}
      </div>
    </div>

    {/* RIGHT PANEL */}
    <div className="bg-white p-5 rounded-2xl shadow-lg border">

      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Products
      </h2>

      {products.length ? (
        <ShowSingleProduct data={products} />
      ) : (
        <div className="flex justify-center items-center h-[200px] text-gray-500">
          No Products Found 😢
        </div>
      )}
    </div>
  </div>
</div>
  );
};