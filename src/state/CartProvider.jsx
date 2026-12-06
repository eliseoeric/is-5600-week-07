import React, { useReducer, useContext } from 'react';

const CartContext = React.createContext();

const initialState = {
  itemsById: {},
  allItems: [],
};

const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_ITEM_QUANTITY = 'UPDATE_ITEM_QUANTITY';

const cartReducer = (state, action) => {
  const { payload } = action;

  switch (action.type) {
    case ADD_ITEM: {
      const existingItem = state.itemsById[payload._id];

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [payload._id]: {
            ...payload,
            quantity: existingItem ? existingItem.quantity + 1 : 1,
          },
        },
        allItems: Array.from(
          new Set([...state.allItems, payload._id])
        ),
      };
    }

    case REMOVE_ITEM: {
      const itemsById = { ...state.itemsById };
      delete itemsById[payload._id];

      return {
        ...state,
        itemsById,
        allItems: state.allItems.filter(
          (itemId) => itemId !== payload._id
        ),
      };
    }

    case UPDATE_ITEM_QUANTITY: {
      const { productId, quantity } = payload;

      if (!state.itemsById[productId]) {
        return state;
      }

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [productId]: {
            ...state.itemsById[productId],
            quantity,
          },
        },
      };
    }

    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const removeFromCart = (product) => {
    dispatch({ type: REMOVE_ITEM, payload: product });
  };

  const addToCart = (product) => {
    dispatch({ type: ADD_ITEM, payload: product });
  };

  const updateItemQuantity = (productId, quantity) => {
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return;
    }

    dispatch({
      type: UPDATE_ITEM_QUANTITY,
      payload: {
        productId,
        quantity: newQuantity,
      },
    });
  };

  const getCartItems = () => {
    return state.allItems.map(
      (itemId) => state.itemsById[itemId]
    );
  };

  const getCartTotal = () => {
    return getCartItems().reduce(
      (total, item) => total + Number(item.price) * item.quantity,
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems: getCartItems(),
        addToCart,
        updateItemQuantity,
        removeFromCart,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => useContext(CartContext);

export { CartProvider, useCart };