import React from "react";
import { BrowserRouter, Route, Routes,} from "react-router-dom";
import Home from "./Pages/Home.jsx";
import ProductView from "./Pages/ProductView.jsx";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductView />} />
      </Routes>
    </BrowserRouter>
  )
}