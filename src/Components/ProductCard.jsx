import { useState } from "react";
import { Button } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import BlockIcon from "@mui/icons-material/Block";

function ProductCard({ product, addToCart }) {
  const [message, setMessage] = useState("");

  const handleAdd = () => {
    if (product.stock === 0) {
      setMessage("❌ Out of stock!");
    } else {
      addToCart(product);
      setMessage("✅ Added to cart!");
    }
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>
      <p>₹ {product.price}</p>
      <p>Stock: {product.stock}</p>

      <Button
        variant="contained"
        color={product.stock <= 0 ? "inherit" : "primary"}
        startIcon={product.stock <= 0 ? <BlockIcon /> : <AddShoppingCartIcon />}
        onClick={handleAdd}
        disabled={product.stock <= 0}
        fullWidth
      >
        {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
      </Button>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default ProductCard;
