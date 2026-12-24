
import React from "react";
import "./Vegetable.css";

const vegetables = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    price: "₹40",
    quantity: "1 kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 2,
    name: "Potatoes",
    price: "₹30",
    quantity: "1 kg",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600",
    tag: "Daily Essential",
  },
  {
    id: 3,
    name: "Red Onions",
    price: "₹35",
    quantity: "1 kg",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 4,
    name: "Fresh Carrots",
    price: "₹40",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600",
    tag: "Healthy",
  },
  {
    id: 5,
    name: "Broccoli",
    price: "₹60",
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600",
    tag: "Green Choice",
  },
  {
    id: 6,
    name: "Green Capsicum",
    price: "₹45",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 7,
    name: "Cauliflower",
    price: "₹35",
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=600",
    tag: "Farm Fresh",
  },
  {
    id: 8,
    name: "Cucumber",
    price: "₹30",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600",
    tag: "Refreshing",
  },
  {
    id: 9,
    name: "Fresh Spinach",
    price: "₹25",
    quantity: "1 bunch",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600",
    tag: "Healthy",
  },
  {
    id: 10,
    name: "Brinjal",
    price: "₹40",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1659261200852-3c1b5e9e1f2a?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 11,
    name: "Green Peas",
    price: "₹50",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=600",
    tag: "Fresh",
  },
  {
    id: 12,
    name: "Red Bell Pepper",
    price: "₹70",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600",
    tag: "Premium",
  },
  {
    id: 13,
    name: "Cabbage",
    price: "₹30",
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=600",
    tag: "Farm Fresh",
  },
  {
    id: 14,
    name: "Fresh Radish",
    price: "₹25",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600",
    tag: "Healthy",
  },
  {
    id: 15,
    name: "Lady Finger",
    price: "₹35",
    quantity: "500 g",
    image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 16,
    name: "Sweet Corn",
    price: "₹40",
    quantity: "2 pieces",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600",
    tag: "Popular",
  },
];

function Vagitable() {
  return (
    <div className="vegetable-page">

      {/* Hero Section */}
      <section className="vegetable-hero">
        <div className="vegetable-hero-content">
          <span className="vegetable-label">
            FRESH FROM THE FARM
          </span>

          <h1>
            Eat Fresh,
            <span> Live Healthy!</span>
          </h1>

          <p>
            Bring home fresh, nutritious and delicious vegetables.
            Carefully selected from farms to make your meals healthier
            every day.
          </p>

          <a href="#vegetable-products" className="vegetable-shop-btn">
            Explore Vegetables <span>→</span>
          </a>

          <div className="vegetable-hero-points">
            <span>✓ Farm Fresh</span>
            <span>✓ Quality Checked</span>
            <span>✓ Healthy Food</span>
          </div>
        </div>

        <div className="vegetable-hero-image">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000"
            alt="Fresh colorful vegetables"
          />

          <div className="vegetable-image-badge">
            <strong>100%</strong>
            <span>Fresh Vegetables</span>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="vegetable-benefits">

        <div className="vegetable-benefit">
          <span>🥦</span>
          <div>
            <h3>Farm Fresh</h3>
            <p>Fresh from farms</p>
          </div>
        </div>

        <div className="vegetable-benefit">
          <span>🚚</span>
          <div>
            <h3>Fast Delivery</h3>
            <p>At your doorstep</p>
          </div>
        </div>

        <div className="vegetable-benefit">
          <span>🌿</span>
          <div>
            <h3>Healthy Choice</h3>
            <p>Goodness of nature</p>
          </div>
        </div>

        <div className="vegetable-benefit">
          <span>⭐</span>
          <div>
            <h3>Best Quality</h3>
            <p>Carefully selected</p>
          </div>
        </div>

      </section>

      {/* Vegetable Products */}
      <section
        className="vegetable-products"
        id="vegetable-products"
      >

        <div className="vegetable-section-heading">
          <div>
            <span className="vegetable-label">
              OUR FRESH COLLECTION
            </span>

            <h2>Explore Fresh Vegetables</h2>

            <p>
              Choose from our collection of fresh and healthy vegetables.
            </p>
          </div>

          <span className="vegetable-count">
            {vegetables.length} Products
          </span>
        </div>

        <div className="vegetable-grid">
          {vegetables.map((vegetable) => (
            <div className="vegetable-card" key={vegetable.id}>

              <div className="vegetable-card-image">
                <img
                  src={vegetable.image}
                  alt={vegetable.name}
                  loading="lazy"
                />

                <span className="vegetable-tag">
                  {vegetable.tag}
                </span>
              </div>

              <div className="vegetable-card-content">
                <h3>{vegetable.name}</h3>

                <p className="vegetable-quantity">
                  {vegetable.quantity}
                </p>

                <div className="vegetable-card-bottom">
                  <div>
                    <strong>{vegetable.price}</strong>
                    <span> / {vegetable.quantity}</span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Add ${vegetable.name} to cart`}
                  >
                    + Add
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* Bottom Banner */}
      <section className="vegetable-banner">
        <div>
          <span>GOOD FOOD, GOOD MOOD</span>

          <h2>Fresh Vegetables, Healthy Lifestyle!</h2>

          <p>
            Make every meal special with fresh and nutritious vegetables.
          </p>
        </div>

        <div className="vegetable-banner-emoji">
          🥕 🥦 🍅 🌽
        </div>
      </section>

    </div>
  );
}

export default Vagitable;
