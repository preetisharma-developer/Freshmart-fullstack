
import React from "react";
import "./Fruit.css";

const fruits = [
  {
    id: 1,
    name: "Fresh Apples",
    price: "₹149",
    quantity: "1 kg",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 2,
    name: "Sweet Bananas",
    price: "₹55",
    quantity: "1 dozen",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Juicy Oranges",
    price: "₹80",
    quantity: "1 kg",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?w=600",
    tag: "Vitamin C",
  },
  {
    id: 4,
    name: "Fresh Grapes",
    price: "₹90",
    quantity: "500 g",
    image:
      "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 5,
    name: "Sweet Mangoes",
    price: "₹100",
    quantity: "1 kg",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600",
    tag: "Seasonal",
  },
  {
    id: 6,
    name: "Red Strawberries",
    price: "₹120",
    quantity: "250 g",
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 7,
    name: "Watermelon",
    price: "₹40",
    quantity: "1 kg",
    image:
      "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=600",
    tag: "Refreshing",
  },
  {
    id: 8,
    name: "Pineapple",
    price: "₹65",
    quantity: "1 piece",
    image:
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=600",
    tag: "Tropical",
  },
  {
    id: 9,
    name: "Fresh Kiwi",
    price: "₹60",
    quantity: "3 pieces",
    image:
      "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=600",
    tag: "Healthy",
  },
  {
    id: 10,
    name: "Pomegranate",
    price: "₹120",
    quantity: "1 kg",
    image:
      "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=600",
    tag: "Fresh Pick",
  },
  {
    id: 11,
    name: "Papaya",
    price: "₹50",
    quantity: "1 kg",
    image:
      "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=600",
    tag: "Healthy",
  },
  {
    id: 12,
    name: "Fresh Blueberries",
    price: "₹180",
    quantity: "125 g",
    image:
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600",
    tag: "Premium",
  },
];

function Fruit() {
  return (
    <div className="fruit-page">

      {/* Hero Section */}
      <section className="fruit-hero">
        <div className="fruit-hero-content">
          <span className="fruit-label">
            FRESHNESS YOU CAN TASTE
          </span>

          <h1>
            Nature's Sweetest
            <span> Fruits For You!</span>
          </h1>

          <p>
            Enjoy fresh, juicy and naturally delicious fruits.
            Handpicked with care and delivered fresh to your home.
          </p>

          <a href="#fruit-products" className="fruit-shop-btn">
            Explore Fruits <span>→</span>
          </a>

          <div className="fruit-hero-points">
            <span>✓ 100% Fresh</span>
            <span>✓ Quality Checked</span>
            <span>✓ Great Taste</span>
          </div>
        </div>

        <div className="fruit-hero-image">
          <img
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1000"
            alt="Fresh colorful fruits"
          />
          <div className="fruit-image-badge">
            <strong>100%</strong>
            <span>Fresh Fruits</span>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="fruit-benefits">
        <div className="fruit-benefit">
          <span>🍎</span>
          <div>
            <h3>Fresh Fruits</h3>
            <p>Freshness in every bite</p>
          </div>
        </div>

        <div className="fruit-benefit">
          <span>🚚</span>
          <div>
            <h3>Fast Delivery</h3>
            <p>At your doorstep</p>
          </div>
        </div>

        <div className="fruit-benefit">
          <span>🌿</span>
          <div>
            <h3>Healthy Choice</h3>
            <p>Goodness of nature</p>
          </div>
        </div>

        <div className="fruit-benefit">
          <span>⭐</span>
          <div>
            <h3>Best Quality</h3>
            <p>Carefully selected</p>
          </div>
        </div>
      </section>

      {/* Fruit Products Section */}
      <section className="fruit-products" id="fruit-products">

        <div className="fruit-section-heading">
          <div>
            <span className="fruit-label">OUR FRESH COLLECTION</span>
            <h2>Explore Fresh Fruits</h2>
            <p>
              Discover a colorful collection of delicious and
              healthy fruits.
            </p>
          </div>

          <span className="fruit-count">
            {fruits.length} Products
          </span>
        </div>

        <div className="fruit-grid">
          {fruits.map((fruit) => (
            <div className="fruit-card" key={fruit.id}>
              <div className="fruit-card-image">
                <img src={fruit.image} alt={fruit.name} />

                <span className="fruit-tag">
                  {fruit.tag}
                </span>
              </div>

              <div className="fruit-card-content">
                <h3>{fruit.name}</h3>

                <p className="fruit-quantity">
                  {fruit.quantity}
                </p>

                <div className="fruit-card-bottom">
                  <div>
                    <strong>{fruit.price}</strong>
                    <span> / {fruit.quantity}</span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Add ${fruit.name} to cart`}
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
      <section className="fruit-banner">
        <div>
          <span>HEALTH STARTS WITH NATURE</span>
          <h2>Eat Fresh. Stay Healthy. Live Better!</h2>
          <p>
            Bring home the goodness of fresh fruits every day.
          </p>
        </div>

        <div className="fruit-banner-emoji">
          🍉 🍊 🍓 🍍
        </div>
      </section>

    </div>
  );
}

export default Fruit;
