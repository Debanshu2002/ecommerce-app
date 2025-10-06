import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";

function AddItemPage({ products, setProducts }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Trim and validate inputs
    const name = form.name.trim();
    const category = form.category.trim();
    const price = parseFloat(form.price);
    const stock = parseInt(form.stock);

    if (
      !name ||
      !category ||
      isNaN(price) ||
      isNaN(stock) ||
      price <= 0 ||
      stock <= 0
    ) {
      alert("Please enter valid name, category, price, and stock.");
      return;
    }

    // Find existing product by name (case-insensitive)
    const existingIndex = products.findIndex(
      (p) => p.name.trim().toLowerCase() === name.toLowerCase()
    );

    let updatedProducts;

    if (existingIndex !== -1) {
      // Product exists: update stock and price
      const existingProduct = products[existingIndex];
      const updatedItem = {
        ...existingProduct,
        price: price, // Update price
        stock: existingProduct.stock + stock, // Add stock
      };

      updatedProducts = [...products];
      updatedProducts[existingIndex] = updatedItem;
    } else {
      // New product: create new entry
      const newItem = {
        id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
        name,
        category,
        price,
        stock,
      };

      updatedProducts = [...products, newItem];
    }

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Add New Item</h2>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Category"
          name="category"
          value={form.category}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Price"
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Stock"
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Save Item
        </Button>
      </form>
    </div>
  );
}

export default AddItemPage;
