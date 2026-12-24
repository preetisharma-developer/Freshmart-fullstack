import React, { useState } from "react";
import "./Product.css";

// Categories
const categories = [
  {
    name: "All",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
  },
  {
    name: "Fruits",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500",
  },
  {
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
  },
  {
    name: "Dairy",
    image:
      "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500",
  },
  {
    name: "Snacks",
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500",
  },
  {
    name: "Beverages",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
  },
];

// All Vegetarian Products
const products = [
  // FRUITS
  {
    id: 1,
    title: "Fresh Red Apples",
    category: "Fruits",
    price: 149,
    rating: 4.8,
    quantity: "1 kg",
    thumbnail:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
  },
  
  {
    id: 4,
    title: "Green Grapes",
    category: "Fruits",
    price: 90,
    rating: 4.5,
    quantity: "500 g",
    thumbnail:
      "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500",
  },
  {
    id: 5,
    title: "Fresh Pomegranate",
    category: "Fruits",
    price: 120,
    rating: 4.7,
    quantity: "1 kg",
    thumbnail:
      "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=500",
  },
  {
    id: 6,
    title: "Fresh Mango",
    category: "Fruits",
    price: 100,
    rating: 4.6,
    quantity: "1 kg",
    thumbnail:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500",
  },

  // VEGETABLES
  {
    id: 7,
    title: "Fresh Tomatoes",
    category: "Vegetables",
    price: 40,
    rating: 4.7,
    quantity: "1 kg",
    thumbnail:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
  },
  {
    id: 8,
    title: "Fresh Potatoes",
    category: "Vegetables",
    price: 30,
    rating: 4.6,
    quantity: "1 kg",
    thumbnail:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",
  },
  
  {
    id: 11,
    title: "Green Capsicum",
    category: "Vegetables",
    price: 45,
    rating: 4.4,
    quantity: "500 g",
    thumbnail:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500",
  },
  {
    id: 12,
    title: "Fresh Cauliflower",
    category: "Vegetables",
    price: 35,
    rating: 4.5,
    quantity: "1 piece",
    thumbnail:
      "https://images.unsplash.com/photo-1568584711271-6c929fb49e38?w=500",
  },

  // DAIRY
  {
    id: 13,
    title: "Fresh Milk",
    category: "Dairy",
    price: 68,
    rating: 4.7,
    quantity: "1 litre",
    thumbnail:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
  },
  {
    id: 14,
    title: "Fresh Paneer",
    category: "Dairy",
    price: 90,
    rating: 4.6,
    quantity: "200 g",
    thumbnail:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
  },
  
  {
    id: 16,
    title: "Cheese",
    category: "Dairy",
    price: 150,
    rating: 4.4,
    quantity: "200 g",
    thumbnail:
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500",
  },
  {
    id: 17,
    title: "Fresh Butter",
    category: "Dairy",
    price: 58,
    rating: 4.5,
    quantity: "100 g",
    thumbnail:
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500",
  },

  // SNACKS - VEGETARIAN
  {
    id: 18,
    title: "Potato Chips",
    category: "Snacks",
    price: 20,
    rating: 4.4,
    quantity: "1 packet",
    thumbnail:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500",
  },
  {
    id: 19,
    title: "Roasted Makhana",
    category: "Snacks",
    price: 85,
    rating: 4.6,
    quantity: "100 g",
    thumbnail:
      "https://images.unsplash.com/photo-1599599810694-b5ac4ddf6f4c?w=500",
  },
  {
    id: 20,
    title: "Mixed Dry Fruits",
    category: "Snacks",
    price: 199,
    rating: 4.8,
    quantity: "200 g",
    thumbnail:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500",
  },
  {
    id: 21,
    title: "Peanuts",
    category: "Snacks",
    price: 60,
    rating: 4.5,
    quantity: "250 g",
    thumbnail:
      "https://images.unsplash.com/photo-1567892737950-30c4db37cd89?w=500",
  },
  

  // BEVERAGES
  {
    id: 23,
    title: "Orange Juice",
    category: "Beverages",
    price: 110,
    rating: 4.6,
    quantity: "1 litre",
    thumbnail:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
  },
  {
    id: 24,
    title: "Fresh Lemon Juice",
    category: "Beverages",
    price: 55,
    rating: 4.4,
    quantity: "750 ml",
    thumbnail:
      "https://images.unsplash.com/photo-1513558161293-cfaf765edfd4?w=500",
  },
  {
    id: 25,
    title: "Coconut Water",
    category: "Beverages",
    price: 40,
    rating: 4.5,
    quantity: "200 ml",
    thumbnail:
      "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=500",
  },
  {
    id: 26,
    title: "Mango Juice",
    category: "Beverages",
    price: 95,
    rating: 4.5,
    quantity: "1 litre",
    thumbnail:
      "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=500",
  },
];

function Product() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [cartCount, setCartCount] = useState(0);

  // Category and Search Filtering
  const filteredProducts = products
    .filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;

      return 0;
    });

  // Category Click Function
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearch("");
  };

  return (
    <div className="products-page">

      {/* Page Heading */}
      <section className="products-heading">
        <div>
          <span className="product-tag">FRESH MART STORE</span>

          <h1>Explore Our Products 🛒</h1>

          <p>
            Fresh groceries and daily essentials delivered to your doorstep.
          </p>
        </div>

        <div className="cart-box">
          🛒 My Cart <span>{cartCount}</span>
        </div>
      </section>

      {/* Search and Sort */}
      <section className="product-controls">

        <div className="product-search">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search your favourite products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort Products</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

      </section>

      {/* Categories */}
      <section className="product-categories">

        <div className="category-heading">
          <div>
            <span className="product-tag">EXPLORE THE STORE</span>
            <h2>Shop By Category</h2>
          </div>

          <p>Pick a category to find what you need.</p>
        </div>

        <div className="category-buttons">

          {categories.map((category) => (
            <button
              type="button"
              key={category.name}
              className={
                selectedCategory === category.name
                  ? "active-category"
                  : ""
              }
              onClick={() => handleCategoryClick(category.name)}
            >
              <img
                src={category.image}
                alt={category.name}
              />

              <span>{category.name}</span>
            </button>
          ))}

        </div>
      </section>

      {/* Products */}
      <section className="all-products-section">

        <div className="all-products-heading">

          <div>
            <h2>
              {selectedCategory === "All"
                ? "Our Fresh Products"
                : selectedCategory}
            </h2>

            <p>Choose the best products for your home.</p>
          </div>

          <span>{filteredProducts.length} Products</span>

        </div>

        {filteredProducts.length > 0 ? (

          <div className="all-products-grid">

            {filteredProducts.map((item) => (
              <div className="product-card" key={item.id}>

                <div className="product-image">

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="product-discount">
                    Fresh
                  </span>

                </div>

                <div className="product-details">

                  <span className="product-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p className="product-quantity">
                    {item.quantity}
                  </p>

                  <div className="product-rating">
                    ⭐ {item.rating}
                  </div>

                  <div className="product-bottom">

                    <h4>₹{item.price}</h4>

                    <button
                      onClick={() =>
                        setCartCount((prev) => prev + 1)
                      }
                    >
                      + Add
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>

        ) : (

          <div className="no-products">
            <h3>😕 No Products Found</h3>
            <p>
              Try searching with another product name.
            </p>
          </div>

        )}

      </section>

      {/* Bottom Banner */}
      <section className="product-bottom-banner">
        <h2>Freshness Delivered to Your Doorstep 🌿</h2>
        <p>Shop fresh. Eat healthy. Live better!</p>
      </section>

    </div>
  );
}

export default Product;