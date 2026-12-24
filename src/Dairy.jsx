
import React from "react";
import "./Dairy.css";

const dairyCategories = [
  {
    name: "Milk & Cream",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
    count: "Fresh everyday"
  },
  {
    name: "Fresh Eggs",
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500",
    count: "Farm fresh"
  },
  {
    name: "Butter & Cheese",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500",
    count: "Rich & creamy"
  },
  {
    name: "Paneer & Yogurt",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
    count: "Healthy choices"
  }
];

const dairyProducts = [
  {
    id: 1,
    name: "Fresh Cow Milk",
    weight: "1 Litre",
    price: 60,
    oldPrice: 70,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Farm Fresh Eggs",
    weight: "6 Pieces",
    price: 55,
    oldPrice: 65,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500",
    tag: "Farm Fresh"
  },
  {
    id: 3,
    name: "Cheddar Cheese",
    weight: "200 g",
    price: 120,
    oldPrice: 140,
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500",
    tag: "Popular"
  },
  {
    id: 4,
    name: "Fresh Butter",
    weight: "100 g",
    price: 58,
    oldPrice: 65,
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500",
    tag: "Creamy"
  },
  {
    id: 5,
    name: "Plain Yogurt",
    weight: "400 g",
    price: 45,
    oldPrice: 55,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
    tag: "Healthy"
  },
  {
    id: 6,
    name: "Fresh Paneer",
    weight: "200 g",
    price: 85,
    oldPrice: 95,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
    tag: "Fresh"
  },
  {
    id: 7,
    name: "Chocolate Milk",
    weight: "200 ml",
    price: 35,
    oldPrice: 40,
    image: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=500",
    tag: "Kids Favourite"
  },
  {
    id: 8,
    name: "Mozzarella Cheese",
    weight: "200 g",
    price: 135,
    oldPrice: 150,
    image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=500",
    tag: "Premium"
  }
];

function Dairy() {
  return (
    <div className="dairy-page">

      {/* HERO SECTION */}
      <section className="dairy-hero">
        <div className="dairy-hero-content">
          <span className="dairy-label">PURE • FRESH • NATURAL</span>

          <h1>
            Goodness of <br />
            <span>Everyday Dairy.</span>
          </h1>

          <p>
            Bring home the freshness of farm milk, creamy butter,
            delicious cheese and farm fresh eggs.
          </p>

          <a href="#dairy-products" className="dairy-hero-btn">
            Explore Products <span>→</span>
          </a>

          <div className="dairy-hero-info">
            <div>
              <strong>100%</strong>
              <small>Freshness</small>
            </div>
            <div>
              <strong>Daily</strong>
              <small>Fresh Delivery</small>
            </div>
            <div>
              <strong>Quality</strong>
              <small>Products</small>
            </div>
          </div>
        </div>

        <div className="dairy-hero-image">
          <img
            src="https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1000"
            alt="Fresh milk and dairy products"
          />
          <div className="dairy-floating-card">
            <span>🥛</span>
            <div>
              <strong>Fresh Every Day</strong>
              <small>Pure dairy goodness</small>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="dairy-category-section">
        <div className="dairy-section-heading">
          <div>
            <span className="dairy-label">EXPLORE OUR COLLECTION</span>
            <h2>Shop by Category</h2>
          </div>
          <p>Everything fresh, all in one place.</p>
        </div>

        <div className="dairy-category-grid">
          {dairyCategories.map((category, index) => (
            <div className="dairy-category-card" key={index}>
              <img src={category.image} alt={category.name} />
              <div className="dairy-category-overlay">
                <h3>{category.name}</h3>
                <p>{category.count}</p>
                <span>Explore →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS STRIP */}
      <section className="dairy-benefits">
        <div>
          <span>🥛</span>
          <div>
            <h4>Pure Quality</h4>
            <p>Carefully selected products</p>
          </div>
        </div>
        <div>
          <span>🚚</span>
          <div>
            <h4>Quick Delivery</h4>
            <p>Freshness at your doorstep</p>
          </div>
        </div>
        <div>
          <span>❄️</span>
          <div>
            <h4>Proper Storage</h4>
            <p>Handled with care</p>
          </div>
        </div>
        <div>
          <span>❤️</span>
          <div>
            <h4>Healthy Choices</h4>
            <p>Goodness for your family</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="dairy-products-section" id="dairy-products">
        <div className="dairy-section-heading">
          <div>
            <span className="dairy-label">OUR FRESH PICKS</span>
            <h2>Popular Dairy Products</h2>
          </div>
          <p>Freshness you can taste in every bite.</p>
        </div>

        <div className="dairy-products-grid">
          {dairyProducts.map((product) => (
            <div className="dairy-product-card" key={product.id}>
              <span className="dairy-product-tag">{product.tag}</span>

              <div className="dairy-product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="dairy-product-details">
                <p className="dairy-product-weight">{product.weight}</p>
                <h3>{product.name}</h3>

                <div className="dairy-product-bottom">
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

      {/* BREAKFAST BANNER */}
      <section className="dairy-breakfast-banner">
        <div className="dairy-breakfast-content">
          <span>START YOUR DAY RIGHT</span>
          <h2>
            A Fresh Start <br />
            Begins With <em>Goodness.</em>
          </h2>
          <p>
            Milk, eggs, butter and cheese – make your breakfast
            healthier and more delicious.
          </p>
          <a href="#dairy-products">Shop Breakfast Essentials →</a>
        </div>

        <div className="dairy-breakfast-image">
          <img
            src="https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900"
            alt="Fresh breakfast"
          />
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="dairy-bottom">
        <h2>Freshness You Can Feel. Goodness You Can Trust.</h2>
        <p>Make every meal special with Fresh Mart Dairy & Eggs.</p>
      </section>

    </div>
  );
}

export default Dairy;
