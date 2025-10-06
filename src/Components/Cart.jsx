import { useState } from "react";
import { Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";

function Cart({ cart, removeOne, removeAll, emptyCart, total }) {
  const [message, setMessage] = useState("");

  const notify = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <div className="cart-item-info">
                  {item.name} x {item.quantity} &rarr; ₹
                  {item.price * item.quantity}
                </div>

                <div
                  className={`cart-actions ${
                    item.quantity > 1 ? "stacked" : "single"
                  }`}
                >
                  {item.quantity > 1 && (
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      startIcon={<RemoveCircleOutlineIcon />}
                      onClick={() => removeOne(item.id)}
                    >
                      Remove One
                    </Button>
                  )}
                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => removeAll(item.id)}
                  >
                    Remove All
                  </Button>
                </div>
              </li>
            ))}
          </ul>

          <div className="total">
            <h3>Total: ₹{total}</h3>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<RemoveShoppingCartIcon />}
              onClick={emptyCart}
            >
              Empty Cart
            </Button>
          </div>
        </>
      )}

      {message && <div className="cart-message">{message}</div>}
    </div>
  );
}

export default Cart;
