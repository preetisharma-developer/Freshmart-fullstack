import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [search, setSearch] = useState("");

  // ===== Login Form ke liye useState Hook =====
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      alert(`Searching for: ${search}`);
    }
  };

  // Login wala function
  const handleLogin = (e) => {
    e.preventDefault();
    let isValid = true;

    if (email.trim() === "") {
      setEmailError(" Enter Email ");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (password.trim() === "") {
      setPasswordError("Enter password");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("password at least 6 numbers");
      isValid = false;
    } else {
      setPasswordError("");
    }

    // Agar sab sahi hai tabhi login hoga
    if (isValid) {
      alert("Login Successfully");
      document.querySelector("#loginModal .btn-close").click();
      setEmail("");
      setPassword("");
      setEmailError("");
      setPasswordError("");
    }
  };

  return (
    <>
    <header className="fresh-header">

      {/* Top Navbar */}
      <nav className="fresh-navbar">

        {/* Logo */}
        <a href="/" className="fresh-logo">
          <span className="logo-icon">🌿</span>
          <div className="logo-text">
            <h2>Fresh<span>Mart</span></h2>
            <p>Freshness at your doorstep</p>
          </div>
        </a>

        {/* Delivery Location */}
        <div className="delivery-location">
          <span className="location-icon">📍</span>
          <div>
            <p className="delivery-label">Deliver to</p>
            <h4>Your Location</h4>
          </div>
        </div>

        {/* Search Bar */}
        <form className="fresh-search" onSubmit={handleSearch}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for fruits, vegetables..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {/* Navbar Actions */}
        <div className="navbar-actions">
          <button 
          className="login-btn" 
           type="button"
           data-bs-toggle="modal" 
           data-bs-target="#loginModal"
          >
        <span>👤</span> Login
        </button>

          <button className="cart-btn" type="button">
            <span>🛒</span>
            <span>Cart</span>
            <span className="cart-count">0</span>
          </button>
        </div>
      </nav>

      {/* Category Navigation */}
      <div className="category-navbar">
        <div className="category-links">
          <a href="/">Home</a>
          <a href="/products">All Products</a>
          <a href="/fruits">🍎 Fruits</a>
          <a href="/vegetable">🥦 Vegetable</a>
          <a href="/dairy">🥛 Dairy & Eggs</a>
          <a href="/snacks">🍪 Snacks</a>
          <a href="/beverages">🥤 Beverages</a>
        </div>
        <div className="fresh-offer">
          🌟 Fresh Deals Every Day!
        </div>
      </div>

    </header>

    {/* ===== LOGIN MODAL - AgriFresh jaisa + useState Hook ===== */}
    <div className="modal fade" id="loginModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content" style={{ backgroundColor: "white", padding: "10px", borderRadius: "15px" }}>

          <div className="modal-header" style={{ margin: "10px 20px" }}>
            <h1 className="modal-title fs-4 fw-bold" style={{ color: "seagreen" }}>Welcome Back</h1>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3" style={{ margin: "20px" }}>
              <label className="form-label"><b>Email address</b></label>
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {emailError && <p style={{ color: "red", marginTop: "5px" }}>{emailError}</p>}
            </div>

            <div className="mb-3" style={{ margin: "20px" }}>
              <label className="form-label"><b>Password</b></label>
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {passwordError && <p style={{ color: "red", marginTop: "5px" }}>{passwordError}</p>}
            </div>

            <div className="d-grid gap-2" style={{ margin: "20px" }}>
              <button className="btn btn-success btn-lg" type="submit">
                Login
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
    </>
  );
}

export default Navbar;