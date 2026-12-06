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
      const id = payload._id;

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: {
            ...payload,
            quantity: state.itemsById[id]
              ? state.itemsById[id].quantity + 1
              : 1,
          },
        },
        allItems: [...new Set([...state.allItems, id])],
      };
    }

    case REMOVE_ITEM: {
      const itemsById = { ...state.itemsById };
      delete itemsById[payload._id];

      return {
        ...state,
        itemsById,
        allItems: state.allItems.filter(
          id => id !== payload._id
        ),
      };
    }

    case UPDATE_ITEM_QUANTITY: {
      const { id, quantity } = payload;

      if (!state.itemsById[id]) {
        return state;
      }

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: {
            ...state.itemsById[id],
            quantity: Math.max(1, quantity),
          },
        },
      };
    }

    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  const addToCart = (product) => {
    dispatch({
      type: ADD_ITEM,
      payload: product,
    });
  };

  const removeFromCart = (product) => {
    dispatch({
      type: REMOVE_ITEM,
      payload: product,
    });
  };

  const updateItemQuantity = (id, quantity) => {
    dispatch({
      type: UPDATE_ITEM_QUANTITY,
      payload: { id, quantity },
    });
  };

  const getCartItems = () => {
    return state.allItems.map(
      id => state.itemsById[id]
    );
  };

  const getCartTotal = () => {
    return getCartItems().reduce(
      (total, item) =>
        total + Number(item.price) * item.quantity,
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems: getCartItems(),
        addToCart,
        removeFromCart,
        updateItemQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => useContext(CartContext);

export { CartProvider, useCart, CartContext };