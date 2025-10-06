import { useMemo, useCallback, useState, useEffect } from "react";
import useCart from "../CustomHooks/useCart";
import ProductCard from "./ProductCard";
import Cart from "./Cart";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Shopping({ products, setProducts }) {
  const { cart, addToCart, removeOne, removeAll, emptyCart, total } = useCart();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    }
  }, [setProducts]);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        (category ? p.category === category : true)
    );
  }, [products, search, category]);

  const handleAddToCart = useCallback(
    (product) => {
      if (product.stock <= 0) return;
      addToCart(product);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, stock: p.stock - 1 } : p
        )
      );
    },
    [addToCart, setProducts]
  );

  const handleRemoveOne = useCallback(
    (id) => {
      const item = cart.find((i) => i.id === id);
      if (!item) return;
      removeOne(id);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, stock: p.stock + 1 } : p))
      );
    },
    [cart, removeOne, setProducts]
  );

  const handleRemoveAll = useCallback(
    (id) => {
      const item = cart.find((i) => i.id === id);
      if (!item) return;
      removeAll(id);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, stock: p.stock + item.quantity } : p
        )
      );
    },
    [cart, removeAll, setProducts]
  );

  const handleEmptyCart = useCallback(() => {
    cart.forEach((item) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, stock: p.stock + item.quantity } : p
        )
      );
    });
    emptyCart(); // Empty the cart after updating stock
  }, [cart, emptyCart, setProducts]);

  return (
    <div className="shopping-page">
      <div className="products-section">
        <h1>
          <ShoppingCartIcon style={{ marginRight: "10px" }} />
          Simple E-Commerce
        </h1>

        <div className="filters">
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {Array.from(new Set(products.map((p) => p.category))).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>

      <Cart
        cart={cart}
        removeOne={handleRemoveOne}
        removeAll={handleRemoveAll}
        emptyCart={handleEmptyCart}
        total={total}
      />
    </div>
  );
}

export default Shopping;
