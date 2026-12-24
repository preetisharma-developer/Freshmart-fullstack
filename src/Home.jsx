import React, { useState } from "react";
import "./Home.css";

// Categories Data
const categories = [
  {
    id: 1,
    name: "Fresh Fruits",
    emoji: "🍎",
    color: "#fff0ed",
  },
  {
    id: 2,
    name: "Vegetables",
    emoji: "🥦",
    color: "#e8f7e9",
  },
  {
    id: 3,
    name: "Dairy & Eggs",
    emoji: "🥛",
    color: "#fff5d9",
  },
  {
    id: 4,
    name: "Bakery",
    emoji: "🍞",
    color: "#fff0df",
  },
  {
    id: 5,
    name: "Snacks",
    emoji: "🍪",
    color: "#f5eaff",
  },
  {
    id: 6,
    name: "Beverages",
    emoji: "🥤",
    color: "#e5f5ff",
  },
  {
    id: 7,
    name: "Organic Food",
    emoji: "🌱",
    color: "#e8f7e9",
  },
  {
    id: 8,
    name: "Household",
    emoji: "🧴",
    color: "#ffe9f0",
  },
];

// Products Data
const products = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fresh Fruits",
    price: 149,
    oldPrice: 199,
    unit: "1 kg",
    rating: 4.8,
    badge: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    name: "Fresh Bananas",
    category: "Fresh Fruits",
    price: 49,
    oldPrice: 65,
    unit: "1 dozen",
    rating: 4.7,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    name: "Organic Broccoli",
    category: "Vegetables",
    price: 59,
    oldPrice: 79,
    unit: "500 g",
    rating: 4.6,
    badge: "FRESH",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    name: "Fresh Strawberries",
    category: "Fresh Fruits",
    price: 99,
    oldPrice: 129,
    unit: "250 g",
    rating: 4.9,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 39,
    oldPrice: 49,
    unit: "500 g",
    rating: 4.5,
    badge: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 6,
    name: "Fresh Milk",
    category: "Dairy & Eggs",
    price: 32,
    oldPrice: 36,
    unit: "500 ml",
    rating: 4.8,
    badge: "DAILY ESSENTIAL",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 7,
    name: "Fresh Avocado",
    category: "Fresh Fruits",
    price: 89,
    oldPrice: 119,
    unit: "2 pieces",
    rating: 4.6,
    badge: "HEALTHY",
    image:
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 8,
    name: "Fresh Bell Peppers",
    category: "Vegetables",
    price: 69,
    oldPrice: 89,
    unit: "500 g",
    rating: 4.7,
    badge: "FRESH",
    image:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=500&q=80",
  },
  //  DAIRY & EGGS
  {
    id: 9,
    name: "Fresh Milk",
    category: "Dairy & Eggs",
    price: 32,
    oldPrice: 36,
    unit: "500 ml",
    rating: 4.8,
    badge: "DAILY ESSENTIAL",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
  },
  {
    id: 10,
    name: "Fresh Cheese",
    category: "Dairy & Eggs",
    price: 120,
    oldPrice: 150,
    unit: "200 g",
    rating: 4.7,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500",
  },
  {
    id: 11,
    name: "Fresh Butter",
    category: "Dairy & Eggs",
    price: 55,
    oldPrice: 65,
    unit: "100 g",
    rating: 4.6,
    badge: "FRESH",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500",
  },
  {
    id: 12,
    name: "Fresh Eggs",
    category: "Dairy & Eggs",
    price: 75,
    oldPrice: 90,
    unit: "6 pieces",
    rating: 4.9,
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500",
  },

  // BAKERY
  {
    id: 13,
    name: "White Bread",
    category: "Bakery",
    price: 40,
    oldPrice: 50,
    unit: "400 g",
    rating: 4.7,
    badge: "FRESH",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
  },
  {
    id: 14,
    name: "Chocolate Cake",
    category: "Bakery",
    price: 299,
    oldPrice: 350,
    unit: "500 g",
    rating: 4.9,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  },
  {
    id: 15,
    name: "Fresh Croissants",
    category: "Bakery",
    price: 99,
    oldPrice: 120,
    unit: "4 pieces",
    rating: 4.8,
    badge: "SPECIAL",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500",
  },
  {
    id: 16,
    name: "Fresh Cookies",
    category: "Bakery",
    price: 89,
    oldPrice: 110,
    unit: "250 g",
    rating: 4.6,
    badge: "TASTY",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
  },

  // SNACKS
  {
    id: 17,
    name: "Potato Chips",
    category: "Snacks",
    price: 30,
    oldPrice: 40,
    unit: "100 g",
    rating: 4.5,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500",
  },
  {
    id: 18,
    name: "Chocolate Cookies",
    category: "Snacks",
    price: 60,
    oldPrice: 75,
    unit: "150 g",
    rating: 4.7,
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
  },
  {
    id: 19,
    name: "Mixed Nuts",
    category: "Snacks",
    price: 180,
    oldPrice: 220,
    unit: "250 g",
    rating: 4.8,
    badge: "HEALTHY",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500",
  },
  {
    id: 20,
    name: "Popcorn",
    category: "Snacks",
    price: 50,
    oldPrice: 65,
    unit: "100 g",
    rating: 4.6,
    badge: "TASTY",
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=500",
  },

  // BEVERAGES
  {
    id: 21,
    name: "Orange Juice",
    category: "Beverages",
    price: 99,
    oldPrice: 120,
    unit: "1 litre",
    rating: 4.8,
    badge: "FRESH",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
  },
  {
    id: 22,
    name: "Fresh Lemonade",
    category: "Beverages",
    price: 60,
    oldPrice: 75,
    unit: "500 ml",
    rating: 4.6,
    badge: "SUMMER PICK",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500",
  },
  {
    id: 23,
    name: "Cold Coffee",
    category: "Beverages",
    price: 80,
    oldPrice: 100,
    unit: "300 ml",
    rating: 4.7,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
  },
  {
    id: 24,
    name: "Fresh Smoothie",
    category: "Beverages",
    price: 120,
    oldPrice: 150,
    unit: "300 ml",
    rating: 4.9,
    badge: "HEALTHY",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500",
  },
  // ORGANIC FOOD
  {
    id: 25,
    name: "Organic Almonds",
    category: "Organic Food",
    price: 250,
    oldPrice: 300,
    unit: "250 g",
    rating: 4.8,
    badge: "ORGANIC",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500",
  },
  {
    id: 26,
    name: "Organic Green Leaves",
    category: "Organic Food",
    price: 45,
    oldPrice: 60,
    unit: "250 g",
    rating: 4.6,
    badge: "FRESH",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
  },
  {
    id: 27,
    name: "Organic Avocado",
    category: "Organic Food",
    price: 120,
    oldPrice: 150,
    unit: "2 pieces",
    rating: 4.8,
    badge: "HEALTHY",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500",
  },
  {
    id: 28,
    name: "Organic Apples",
    category: "Organic Food",
    price: 170,
    oldPrice: 200,
    unit: "1 kg",
    rating: 4.9,
    badge: "ORGANIC",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
  },

  // HOUSEHOLD
  {
    id: 29,
    name: "Liquid Hand Wash",
    category: "Household",
    price: 99,
    oldPrice: 120,
    unit: "250 ml",
    rating: 4.7,
    badge: "DAILY USE",
    image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500",
  },
  {
    id: 30,
    name: "Cleaning Supplies",
    category: "Household",
    price: 149,
    oldPrice: 180,
    unit: "1 pack",
    rating: 4.6,
    badge: "USEFUL",
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500",
  },
  {
    id: 31,
    name: "Dishwashing Liquid",
    category: "Household",
    price: 85,
    oldPrice: 100,
    unit: "500 ml",
    rating: 4.5,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500",
  },
  {
    id: 32,
    name: "Home Care Essentials",
    category: "Household",
    price: 199,
    oldPrice: 250,
    unit: "1 pack",
    rating: 4.8,
    badge: "VALUE PACK",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
  },


];

// Why Choose Us Data
const benefits = [
  {
    id: 1,
    icon: "🚚",
    title: "Fast Delivery",
    description: "Get your daily essentials delivered quickly.",
  },
  {
    id: 2,
    icon: "🌿",
    title: "Fresh Products",
    description: "Carefully selected fresh fruits and vegetables.",
  },
  {
    id: 3,
    icon: "💰",
    title: "Best Prices",
    description: "Quality groceries at affordable prices.",
  },
  {
    id: 4,
    icon: "💚",
    title: "Easy Shopping",
    description: "Shop your daily needs from the comfort of home.",
  },
];

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [addedProducts, setAddedProducts] = useState([]);

  // Filter Products
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  // Add To Cart
  const handleAddToCart = (product) => {
    setCartCount((previousCount) => previousCount + 1);

    setAddedProducts((previousProducts) => [
      ...previousProducts,
      product.id,
    ]);
  };

  return (
    <main className="fresh-home">

      {/* HERO SECTION */}
      <section className="fresh-hero">
        <div className="hero-content">
          <span className="hero-label">
            🌱 FRESHNESS YOU CAN TRUST
          </span>

          <h1>
            Fresh Food,
            <br />
            <span>Happy Life.</span>
          </h1>

          <p>
            Bring home nature's goodness with fresh fruits,
            vegetables and everyday essentials.
          </p>

          <div className="hero-buttons">
            <a href="#fresh-products" className="hero-btn">
              Shop Now <span>→</span>
            </a>

            <a href="#categories" className="hero-secondary-btn">
              Explore Categories
            </a>
          </div>

          <div className="hero-trust">
            <span>✓ Quality Products</span>
            <span>✓ Fresh Every Day</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>

          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85"
            alt="Fresh fruits and vegetables"
          />

          <div className="floating-card floating-card-top">
            <span>🌿</span>
            <div>
              <strong>100% Fresh</strong>
              <small>Selected with care</small>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span>🛒</span>
            <div>
              <strong>Everyday Essentials</strong>
              <small>All in one place</small>
            </div>
          </div>

          <span className="hero-decoration decoration-one">✦</span>
          <span className="hero-decoration decoration-two">✳</span>
        </div>
      </section>

      {/* PROMISE BAR */}
      <section className="promise-bar">
        <div>
          <span>🥬</span>
          <p>Fresh Quality</p>
        </div>

        <div>
          <span>🚚</span>
          <p>Quick Delivery</p>
        </div>

        <div>
          <span>💳</span>
          <p>Secure Payments</p>
        </div>

        <div>
          <span>🎁</span>
          <p>Great Offers</p>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="home-section category-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE OUR STORE</span>
            <h2>
              Shop by <span>Category</span>
            </h2>
            <p>Everything you need, all in one place.</p>
          </div>

          <a href="#fresh-products" className="view-all">
            View Products →
          </a>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              className="category-card"
              style={{ "--category-color": category.color }}
              onClick={() => {
                setSelectedCategory(category.name);
                document
                  .getElementById("fresh-products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="category-icon">
                {category.emoji}
              </div>

              <h3>{category.name}</h3>

              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="home-section products-section" id="fresh-products">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">FRESH PICKS FOR YOU</span>
            <h2>
              Our Fresh <span>Products</span>
            </h2>
            <p>Discover your daily favourites.</p>
          </div>

          <div className="product-filter">
            <button
              type="button"
              className={selectedCategory === "All" ? "filter-active" : ""}
              onClick={() => setSelectedCategory("All")}
            >
              All
            </button>

            <button
              type="button"
              className={
                selectedCategory === "Fresh Fruits" ? "filter-active" : ""
              }
              onClick={() => setSelectedCategory("Fresh Fruits")}
            >
              Fruits
            </button>

            <button
              type="button"
              className={
                selectedCategory === "Vegetables" ? "filter-active" : ""
              }
              onClick={() => setSelectedCategory("Vegetables")}
            >
              Vegetables
            </button>

            <button
              type="button"
              className={
                selectedCategory === "Dairy & Eggs" ? "filter-active" : ""
              }
              onClick={() => setSelectedCategory("Dairy & Eggs")}
            >
              Dairy
            </button>
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span className="product-badge">
                    {product.badge}
                  </span>

                  <button
                    type="button"
                    className="wishlist-btn"
                    aria-label={`Add ${product.name} to wishlist`}
                    onClick={(event) => {
                      event.currentTarget.classList.toggle("wishlisted");
                    }}
                  >
                    ♡
                  </button>
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="product-rating">
                    <span>★ {product.rating}</span>
                    <small>• {product.unit}</small>
                  </div>

                  <div className="product-bottom">
                    <div className="product-price">
                      <strong>₹{product.price}</strong>
                      <del>₹{product.oldPrice}</del>
                    </div>

                    <button
                      type="button"
                      className="add-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      {addedProducts.includes(product.id)
                        ? "ADD MORE +"
                        : "ADD +"}
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="no-products">
              <span>🛍️</span>
              <h3>Products coming soon!</h3>
              <p>We are adding more products to this category.</p>

              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
              >
                View All Products
              </button>
            </div>
          )}
        </div>

        <div className="cart-feedback" aria-live="polite">
          🛒 Items added in this session: <strong>{cartCount}</strong>
        </div>
      </section>

      {/* SPECIAL OFFER BANNER */}
      <section className="offer-section">
        <div className="offer-content">
          <span className="offer-label">🌿 A LITTLE SOMETHING FOR YOU</span>

          <h2>
            Make Healthy
            <br />
            <span>Eating a Habit!</span>
          </h2>

          <p>
            Explore fresh picks and everyday essentials
            for a happier, healthier home.
          </p>

          <a href="#fresh-products" className="offer-btn">
            Explore Fresh Picks →
          </a>
        </div>

        <div className="offer-visual">
          <div className="offer-circle">
            <span>🍎</span>
            <span>🥑</span>
            <span>🥦</span>
            <span>🍊</span>
            <span>🍇</span>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="home-section benefits-section">
        <div className="section-heading centered-heading">
          <div>
            <span className="section-eyebrow">THE FRESH MART DIFFERENCE</span>
            <h2>
              Why Shop <span>With Us?</span>
            </h2>
            <p>Good food, good choices, and a better shopping experience.</p>
          </div>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.id}>
              <div className="benefit-icon">{benefit.icon}</div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section">
        <div>
          <span className="newsletter-icon">💌</span>

          <div>
            <h2>Stay Fresh with Fresh Mart!</h2>
            <p>Get updates about fresh picks and special offers.</p>
          </div>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault();
            alert("Thank you for subscribing to Fresh Mart!");
          }}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            aria-label="Email address"
            required
          />

          <button type="submit">Subscribe →</button>
        </form>
      </section>

    </main>
  );
}

export default Home;














































