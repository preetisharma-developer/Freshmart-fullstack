
import React from "react";
import "./beverages.css";

const beverageCategories = [
  {
    name: "Fresh Juices",
    subtitle: "Naturally Refreshing",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
  },
  {
    name: "Cold Drinks",
    subtitle: "Chilled & Fizzy",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600"
  },
  {
    name: "Tea & Coffee",
    subtitle: "Your Daily Energy",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
  },
  {
    name: "Milkshakes",
    subtitle: "Creamy Happiness",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
  },
  {
    name: "Energy Drinks",
    subtitle: "Power Your Day",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=600"
  },
  {
    name: "Coconut Water",
    subtitle: "Natural Hydration",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600"
  }
];

const beverageProducts = [
  {
    id: 1,
    name: "Fresh Orange Juice",
    weight: "1 Litre",
    price: 120,
    oldPrice: 140,
    tag: "Fresh",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
  },
  {
    id: 2,
    name: "Mango Juice",
    weight: "1 Litre",
    price: 110,
    oldPrice: 130,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1605027990121-3b2c5c8a5a1d?w=600"
  },
  {
    id: 3,
    name: "Cold Drink",
    weight: "750 ml",
    price: 45,
    oldPrice: 55,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600"
  },
  {
    id: 4,
    name: "Strawberry Milkshake",
    weight: "300 ml",
    price: 90,
    oldPrice: 110,
    tag: "Creamy",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
  },
  {
    id: 5,
    name: "Iced Coffee",
    weight: "300 ml",
    price: 85,
    oldPrice: 100,
    tag: "Chilled",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 6,
    name: "Green Tea",
    weight: "25 Tea Bags",
    price: 150,
    oldPrice: 175,
    tag: "Healthy",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600"
  },
  {
    id: 7,
    name: "Energy Drink",
    weight: "250 ml",
    price: 65,
    oldPrice: 75,
    tag: "Energy",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=600"
  },
  {
    id: 8,
    name: "Fresh Lemonade",
    weight: "500 ml",
    price: 55,
    oldPrice: 65,
    tag: "Refreshing",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"
  },
  {
    id: 9,
    name: "Coconut Water",
    weight: "500 ml",
    price: 60,
    oldPrice: 70,
    tag: "Natural",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600"
  },
  {
    id: 10,
    name: "Cold Coffee",
    weight: "250 ml",
    price: 75,
    oldPrice: 90,
    tag: "Favourite",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 11,
    name: "Watermelon Juice",
    weight: "500 ml",
    price: 70,
    oldPrice: 85,
    tag: "Summer Special",
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600"
  },
  {
    id: 12,
    name: "Mixed Fruit Juice",
    weight: "1 Litre",
    price: 125,
    oldPrice: 145,
    tag: "Fruit Power",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600"
  }
];

function Beverages() {
  return (
    <div className="beverages-page">

      {/* HERO SECTION */}
      <section className="beverages-hero">
        <div className="beverages-hero-content">
          <span className="beverages-label">
            SIP • REFRESH • REPEAT
          </span>

          <h1>
            Refresh Your <br />
            Day With <span>Every Sip.</span>
          </h1>

          <p>
            From fresh fruit juices to chilled drinks, creamy shakes
            and refreshing beverages. Find your perfect drink at Fresh Mart.
          </p>

          <a href="#beverages-products" className="beverages-hero-btn">
            Explore Drinks <span>→</span>
          </a>

          <div className="beverages-hero-stats">
            <div>
              <strong>50+</strong>
              <small>Drink Choices</small>
            </div>
            <div>
              <strong>Fresh</strong>
              <small>Every Day</small>
            </div>
            <div>
              <strong>Cool</strong>
              <small>Refreshing</small>
            </div>
          </div>
        </div>

        <div className="beverages-hero-image">
          <img
            src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1000"
            alt="Refreshing colourful beverages"
          />

          <div className="beverages-floating-card">
            <span>🥤</span>
            <div>
              <strong>Stay Refreshed!</strong>
              <small>Your favourite drinks</small>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="beverages-category-section">
        <div className="beverages-heading">
          <div>
            <span className="beverages-label">EXPLORE THE COLLECTION</span>
            <h2>Find Your Perfect Drink</h2>
          </div>
          <p>Something refreshing for every moment.</p>
        </div>

        <div className="beverages-category-grid">
          {beverageCategories.map((category, index) => (
            <div className="beverages-category-card" key={index}>
              <img src={category.image} alt={category.name} />

              <div className="beverages-category-overlay">
                <h3>{category.name}</h3>
                <p>{category.subtitle}</p>
                <span>Explore Collection →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="beverages-benefits">
        <div>
          <span>🍊</span>
          <div>
            <h4>Refreshing Choices</h4>
            <p>Drinks for every mood</p>
          </div>
        </div>

        <div>
          <span>🧊</span>
          <div>
            <h4>Chilled Products</h4>
            <p>Cool and refreshing</p>
          </div>
        </div>

        <div>
          <span>🚚</span>
          <div>
            <h4>Quick Delivery</h4>
            <p>At your doorstep</p>
          </div>
        </div>

        <div>
          <span>💚</span>
          <div>
            <h4>Quality Drinks</h4>
            <p>Carefully selected</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="beverages-products-section"
        id="beverages-products"
      >
        <div className="beverages-heading">
          <div>
            <span className="beverages-label">CUSTOMER FAVOURITES</span>
            <h2>Popular Beverages</h2>
          </div>
          <p>Pick your favourite and enjoy every sip!</p>
        </div>

        <div className="beverages-products-grid">
          {beverageProducts.map((product) => (
            <div className="beverages-product-card" key={product.id}>
              <span className="beverages-product-tag">{product.tag}</span>

              <div className="beverages-product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="beverages-product-details">
                <p>{product.weight}</p>
                <h3>{product.name}</h3>

                <div className="beverages-product-bottom">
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

      {/* PROMOTIONAL BANNER */}
      <section className="beverages-promo">
        <div className="beverages-promo-content">
          <span>MAKE EVERY SIP SPECIAL</span>

          <h2>
            Fresh Drinks. <br />
            Happy Moments. <br />
            <em>Perfect Refreshment!</em>
          </h2>

          <p>
            Beat the heat with refreshing juices, chilled drinks
            and delicious shakes from Fresh Mart.
          </p>

          <a href="#beverages-products">
            Shop Beverages →
          </a>
        </div>

        <div className="beverages-promo-image">
          <img
            src="https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900"
            alt="Refreshing lemon drinks"
          />
        </div>
      </section>

      {/* BOTTOM */}
      <section className="beverages-bottom">
        <h2>Pour Some Happiness Into Your Day!</h2>
        <p>Fresh Mart – Your Everyday Refreshment Destination.</p>
      </section>

    </div>
  );
}

export default Beverages;
