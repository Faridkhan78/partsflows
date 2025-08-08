import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Register from "./Register";
import Login from "./Login";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductCard from "./components/Product";
import PartsList from "./components/PartsList";
import Shop from "./pages/Shop";
import Blog from "./pages/Blog";
import Homepage from "./pages/Homepage";
import ProductCardImages from "./pages/ProductCard";
import DroneDetails from "./pages/DroneDetails";
import DronCards from "./pages/DronCards";
import AutomativeDetails from "./pages/AutomativeDetails";


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

60
function App() {
  return (
    <>
      <div>
        <Router>
          <Routes>
            <Route path="/" element={<Navbar />} />
            <Route path="/home" element={<Home />} />
            <Route path="/product" element={<ProductCard />} />
            <Route path="/parts" element={<PartsList />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/homepage" element={<Homepage />} />
            <Route path="/drone-details" element={<DroneDetails />} />
            <Route path="/dron-cards" element={<DronCards />} />
            <Route path="/product-card" element={<ProductCardImages />} />
            <Route path="/automative-details" element={<AutomativeDetails />} />

            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
