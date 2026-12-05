import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);
export const initialState = { itemsById: {}, allItems: [] };
export function cartReducer(state, { type, payload }) {
  switch (type) {
    case "ADD_ITEM": {
      if (!payload?._id || !Number.isFinite(payload.price) || payload.price < 0)
        return state;
      const existing = state.itemsById[payload._id];
      return {
        itemsById: {
          ...state.itemsById,
          [payload._id]: {
            ...payload,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
        allItems: existing ? state.allItems : [...state.allItems, payload._id],
      };
    }
    case "UPDATE_ITEM_QUANTITY": {
      const { id, quantity } = payload;
      if (
        !state.itemsById[id] ||
        !Number.isSafeInteger(quantity) ||
        quantity < 1
      )
        return state;
      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: { ...state.itemsById[id], quantity },
        },
      };
    }
    case "REMOVE_ITEM": {
      const itemsById = { ...state.itemsById };
      delete itemsById[payload._id];
      return {
        itemsById,
        allItems: state.allItems.filter((id) => id !== payload._id),
      };
    }
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
}
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const cartItems = state.allItems.map((id) => state.itemsById[id]);
  const addToCart = (product) =>
    dispatch({ type: "ADD_ITEM", payload: product });
  const removeFromCart = (product) =>
    dispatch({ type: "REMOVE_ITEM", payload: product });
  const updateItemQuantity = (id, quantity) =>
    dispatch({ type: "UPDATE_ITEM_QUANTITY", payload: { id, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  const getCartTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateItemQuantity,
        clearCart,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
