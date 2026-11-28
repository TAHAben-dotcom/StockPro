import { useEffect, useState} from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Movements from "./pages/Movements";
import Products from "./pages/Products";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/products">Produits</Link> | <Link to="/movements">Mouvements</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>StockPro Home</h1>} />
        <Route path="/products" element={<Products />} />
        <Route path="/movements" element={<Movements />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;