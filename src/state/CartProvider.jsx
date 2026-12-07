import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);
const initialState = { itemsById: {}, allItems: [] };

const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_ITEM_QUANTITY = 'UPDATE_ITEM_QUANTITY';

function cartReducer(state, { type, payload }) {
  switch (type) {
    case ADD_ITEM: {
      const id = payload._id;
      const previous = state.itemsById[id];
      const quantity = (previous?.quantity ?? 0) + 1;

      return {
        itemsById: {
          ...state.itemsById,
          [id]: { ...payload, quantity },
        },
        allItems: previous ? state.allItems : [...state.allItems, id],
      };
    }

    case UPDATE_ITEM_QUANTITY: {
      const { id, quantity } = payload;
      const item = state.itemsById[id];

      if (!item || !Number.isSafeInteger(quantity) || quantity < 1) {
        return state;
      }

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: { ...item, quantity },
        },
      };
    }

    case REMOVE_ITEM: {
      const id = payload._id;
      const itemsById = { ...state.itemsById };
      delete itemsById[id];

      return {
        itemsById,
        allItems: state.allItems.filter(itemId => itemId !== id),
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const cartItems = state.allItems.map(id => state.itemsById[id]);

  function addToCart(product) {
    dispatch({ type: ADD_ITEM, payload: product });
  }

  function removeFromCart(product) {
    dispatch({ type: REMOVE_ITEM, payload: product });
  }

  function updateItemQuantity(id, quantity) {
    dispatch({ type: UPDATE_ITEM_QUANTITY, payload: { id, quantity } });
  }

  function getCartTotal() {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateItemQuantity, getCartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}