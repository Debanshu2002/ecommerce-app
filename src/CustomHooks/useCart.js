import { useReducer, useCallback, useEffect } from "react";

const initialState = [];

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      const existingItem = state.find((item) => item.id === action.payload.id);
      if (existingItem) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];

    case "REMOVE_ONE":
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case "REMOVE_ALL":
      return state.filter((item) => item.id !== action.payload);

    case "EMPTY_CART":
      return [];

    default:
      return state;
  }
};

function useCart() {
  // Load cart from localStorage initially
  const initializer = () => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : initialState;
  };

  const [cart, dispatch] = useReducer(cartReducer, initialState, initializer);

  // Persist cart to localStorage on every change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback(
    (item) => dispatch({ type: "ADD_ITEM", payload: item }),
    []
  );

  const removeOne = useCallback(
    (id) => dispatch({ type: "REMOVE_ONE", payload: id }),
    []
  );

  const removeAll = useCallback(
    (id) => dispatch({ type: "REMOVE_ALL", payload: id }),
    []
  );

  const emptyCart = useCallback(() => dispatch({ type: "EMPTY_CART" }), []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { cart, addToCart, removeOne, removeAll, emptyCart, total };
}

export default useCart;
