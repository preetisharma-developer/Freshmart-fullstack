
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import Fruit from "./Fruit";
import Vegetable from "./Vegetable";

import Dairy from "./Dairy";
import Snacks from "./Snacks";
import Beverages from "./Beverages";
import Product from "./Product";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fruits" element={<Fruit />} />
        <Route path="/vegetable"element={<Vegetable/>}/>

     
        <Route path="/dairy" element={<Dairy />} />
        <Route path="/snacks" element={<Snacks />} />
        <Route path="/beverages" element={<Beverages />} />
        <Route path="/products" element={<Product />} />

        <Route
          path="*"
          element={<h1>Page Not Found</h1>}
        />
      </Routes>
    </div>
  );
}

export default App;
