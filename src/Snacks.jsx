
import React from "react";
import "./snacks.css";

const snackCategories = [
  {
    name: "Chips & Wafers",
    subtitle: "Crispy & Crunchy",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600"
  },
  {
    name: "Biscuits & Cookies",
    subtitle: "Sweet Moments",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
  },
  {
    name: "Chocolates",
    subtitle: "Chocolate Love",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600"
  },
  {
    name: "Namkeen",
    subtitle: "Indian Flavours",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
  },
  {
    name: "Popcorn",
    subtitle: "Movie Time",
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600"
  },
  {
    name: "Dry Fruits",
    subtitle: "Healthy Snacking",
    image: "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=600"
  }
];

const snackProducts = [
  {
    id: 1,
    name: "Classic Potato Chips",
    weight: "100 g",
    price: 40,
    oldPrice: 50,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600"
  },
  {
    id: 2,
    name: "Chocolate Cookies",
    weight: "200 g",
    price: 85,
    oldPrice: 100,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
  },
  {
    id: 3,
    name: "Dark Chocolate",
    weight: "100 g",
    price: 120,
    oldPrice: 140,
    tag: "Premium",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600"
  },
  {
    id: 4,
    name: "Indian Mix Namkeen",
    weight: "250 g",
    price: 65,
    oldPrice: 80,
    tag: "Indian Favourite",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
  },
  {
    id: 5,
    name: "Salted Popcorn",
    weight: "100 g",
    price: 50,
    oldPrice: 60,
    tag: "Movie Special",
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600"
  },
  {
    id: 6,
    name: "Mixed Dry Fruits",
    weight: "200 g",
    price: 180,
    oldPrice: 210,
    tag: "Healthy",
    image: "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=600"
  },
  {
    id: 7,
    name: "Butter Cookies",
    weight: "150 g",
    price: 75,
    oldPrice: 90,
    tag: "Fresh",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600"
  },
  {
    id: 8,
    name: "Potato Wafers",
    weight: "90 g",
    price: 35,
    oldPrice: 45,
    tag: "Crunchy",
    image: "https://images.unsplash.com/photo-1621939514649-280e2aa6f8e9?w=600"
  },
  {
    id: 9,
    name: "Chocolate Brownies",
    weight: "2 Pieces",
    price: 95,
    oldPrice: 110,
    tag: "Sweet Treat",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
  },
  {
    id: 10,
    name: "Roasted Peanuts",
    weight: "200 g",
    price: 55,
    oldPrice: 65,
    tag: "Protein Rich",
    image: "https://images.unsplash.com/photo-1567892737950-30c4db37cd89?w=600"
  },
  {
    id: 11,
    name: "Cup Noodles",
    weight: "70 g",
    price: 45,
    oldPrice: 55,
    tag: "Quick Snack",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"
  },
  {
    id: 12,
    name: "Fresh Muffins",
    weight: "2 Pieces",
    price: 80,
    oldPrice: 95,
    tag: "Bakery Special",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600"
  }
];

function Snacks() {
  return (
    <div className="snacks-page">

      {/* HERO SECTION */}
      <section className="snacks-hero">
        <div className="snacks-hero-content">
          <span className="snacks-label">
            TASTY • CRUNCHY • DELICIOUS
          </span>

          <h1>
            Happiness Comes <br />
            In Every <span>Bite!</span>
          </h1>

          <p>
            Discover your favourite chips, cookies, chocolates,
            namkeen and delicious treats. Make every snack break special!
          </p>

          <a href="#snacks-products" className="snacks-hero-btn">
            Explore Snacks <span>→</span>
          </a>

          <div className="snacks-hero-stats">
            <div>
              <strong>50+</strong>
              <small>Snack Choices</small>
            </div>
            <div>
              <strong>Fresh</strong>
              <small>Daily Stock</small>
            </div>
            <div>
              <strong>Yummy</strong>
              <small>Every Bite</small>
            </div>
          </div>
        </div>

        <div className="snacks-hero-image">
          <img
            src="https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg"
            alt="Delicious crunchy snacks"
          />

          <div className="snacks-floating-card">
            <span>🍿</span>
            <div>
              <strong>Snack Time!</strong>
              <small>Enjoy every moment</small>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="snacks-category-section">
        <div className="snacks-heading">
          <div>
            <span className="snacks-label">FIND YOUR FAVOURITE</span>
            <h2>Explore Snack Categories</h2>
          </div>
          <p>Something delicious for every mood.</p>
        </div>

        <div className="snacks-category-grid">
          {snackCategories.map((category, index) => (
            <div className="snacks-category-card" key={index}>
              <img src={category.image} alt={category.name} />

              <div className="snacks-category-overlay">
                <h3>{category.name}</h3>
                <p>{category.subtitle}</p>
                <span>Explore Collection →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="snacks-features">
        <div>
          <span>😋</span>
          <div>
            <h4>Delicious Choices</h4>
            <p>Something for every taste</p>
          </div>
        </div>

        <div>
          <span>📦</span>
          <div>
            <h4>Quality Products</h4>
            <p>Carefully selected snacks</p>
          </div>
        </div>

        <div>
          <span>🚚</span>
          <div>
            <h4>Fast Delivery</h4>
            <p>At your doorstep</p>
          </div>
        </div>

        <div>
          <span>💚</span>
          <div>
            <h4>Great Prices</h4>
            <p>Enjoy more for less</p>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="snacks-products-section" id="snacks-products">
        <div className="snacks-heading">
          <div>
            <span className="snacks-label">HANDPICKED FOR YOU</span>
            <h2>Popular Snacks</h2>
          </div>
          <p>Grab your favourite treats today!</p>
        </div>

        <div className="snacks-products-grid">
          {snackProducts.map((product) => (
            <div className="snacks-product-card" key={product.id}>
              <span className="snacks-product-tag">{product.tag}</span>

              <div className="snacks-product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="snacks-product-details">
                <p>{product.weight}</p>
                <h3>{product.name}</h3>

                <div className="snacks-product-bottom">
                  <div>
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                  </div>

                  <button
                    onClick={() => alert(`${product.name} added to cart!`)}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL BANNER */}
      <section className="snacks-promo">
        <div className="snacks-promo-content">
          <span>YOUR HAPPY SNACK BREAK</span>

          <h2>
            Good Mood. <br />
            Great Snacks. <br />
            <em>Better Moments!</em>
          </h2>

          <p>
            From crunchy chips to delicious cookies,
            find everything you love at Fresh Mart.
          </p>

          <a href="#snacks-products">
            Shop Your Favourites →
          </a>
        </div>

        <div className="snacks-promo-image">
          <img
            src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900"
            alt="Delicious cookies"
          />
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="snacks-bottom">
        <h2>Life Is Better With A Little Snack!</h2>
        <p>Make your everyday moments more delicious with Fresh Mart.</p>
      </section>

    </div>
  );
}

export default Snacks;
