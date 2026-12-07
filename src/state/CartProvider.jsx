import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

const initialState = {
  itemsById: {},
  allItems: [],
};

export function cartReducer(state, action) {
  const { payload } = action;

  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.itemsById[payload._id];

      return {
        itemsById: {
          ...state.itemsById,
          [payload._id]: {
            ...payload,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
        allItems: existing
          ? state.allItems
          : [...state.allItems, payload._id],
      };
    }

    case 'UPDATE_ITEM_QUANTITY': {
      const { id, quantity } = payload;

      if (
        !state.itemsById[id] ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return state;
      }

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: {
            ...state.itemsById[id],
            quantity,
          },
        },
      };
    }

    case 'REMOVE_ITEM': {
      const itemsById = { ...state.itemsById };
      delete itemsById[payload._id];

      return {
        itemsById,
        allItems: state.allItems.filter((id) => id !== payload._id),
      };
    }

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const cartItems = state.allItems.map((id) => state.itemsById[id]);

  function addToCart(product) {
    dispatch({ type: 'ADD_ITEM', payload: product });
  }

  function removeFromCart(product) {
    dispatch({ type: 'REMOVE_ITEM', payload: product });
  }

  function updateItemQuantity(id, quantity) {
    dispatch({
      type: 'UPDATE_ITEM_QUANTITY',
      payload: { id, quantity: Number(quantity) },
    });
  }

  function getCartTotal() {
    return cartItems.reduce(
      (total, item) => total + Number(item.price) * item.quantity,
      0
    );
  }

  function clearCart() {
    dispatch({ type: 'CLEAR_CART' });
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateItemQuantity,
        getCartTotal,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}