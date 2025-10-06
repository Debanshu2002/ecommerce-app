import "./App.css";
import Shopping from "./Components/Shopping";
import AddItemPage from "./Components/AddItemPage";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000, stock: 5 },
  { id: 2, name: "Phone", category: "Electronics", price: 30000, stock: 10 },
  { id: 3, name: "Shoes", category: "Fashion", price: 2000, stock: 10 },
  { id: 4, name: "T-Shirt", category: "Fashion", price: 500, stock: 3 },
];

function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
    <Router>
      <nav style={{ margin: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>
          🛒 Home
        </Link>
        <Link to="/add">➕ Add New Item</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Shopping products={products} setProducts={setProducts} />}
        />
        <Route
          path="/add"
          element={
            <AddItemPage products={products} setProducts={setProducts} />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
