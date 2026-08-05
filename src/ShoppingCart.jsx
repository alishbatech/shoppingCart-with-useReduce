import { useReducer } from "react";

// Action Types (Constants)
const ADD_ITEM = "ADD_ITEM";
const REMOVE_ITEM = "REMOVE_ITEM";
const UPDATE_QUANTITY = "UPDATE_QUANTITY";
const CLEAR_CART = "CLEAR_CART";

// Initial State
const initialState = {
  items: [],
  totalAmount: 0,
  totalItems: 0,
};

// Reducer Function
const reducer = (state, action) => {
  console.log("Action dispatched:", action);

  switch (action.type) {
    case ADD_ITEM: {
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      let updatedItems;

      if (existingItemIndex >= 0) {
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1,
        };
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      return {
        ...state,
        items: updatedItems,
        totalAmount: updatedItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
        totalItems: updatedItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      };
    }

    case REMOVE_ITEM: {
      const filteredItems = state.items.filter(
        (item) => item.id !== action.payload.id
      );

      return {
        ...state,
        items: filteredItems,
        totalAmount: filteredItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
        totalItems: filteredItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      };
    }

    case UPDATE_QUANTITY: {
      if (action.payload.quantity === 0) {
        return reducer(state, {
          type: REMOVE_ITEM,
          payload: { id: action.payload.id },
        });
      }

      const updatedQuantityItems = state.items.map((item) => {
        if (item.id === action.payload.id) {
          return { ...item, quantity: action.payload.quantity };
        }
        return item;
      });

      return {
        ...state,
        items: updatedQuantityItems,
        totalAmount: updatedQuantityItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
        totalItems: updatedQuantityItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      };
    }

    case CLEAR_CART:
      return initialState;

    default:
      return state;
  }
};

// Main Component
export const ShoppingCart = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const products = [
    { id: 1, name: "React Course", price: 49.99 },
    { id: 2, name: "Node.js Course", price: 39.99 },
    { id: 3, name: "JavaScript Bundle", price: 89.99 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 py-10 px-5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {/* Products Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">
            📚 Products
          </h2>

          <div className="space-y-5">
            {products.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl p-5 flex justify-between items-center hover:shadow-lg transition"
              >
                <div>
                  <h3 className="text-xl font-semibold">
                    {product.name}
                  </h3>
                  <p className="text-green-600 font-bold text-lg">
                    ${product.price}
                  </p>
                </div>

                <button
                  onClick={() =>
                    dispatch({ type: ADD_ITEM, payload: product })
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Cart */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">
            🛒 Shopping Cart
          </h2>

          {state.items.length === 0 ? (
            <div className="text-center py-10 text-gray-500 text-lg">
              Your cart is empty 😔
            </div>
          ) : (
            <>
              <div className="space-y-5">
                {state.items.map((item) => (
                  <div
                    key={item.id}
                    className="border rounded-xl p-4 shadow-sm"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg">
                          {item.name}
                        </h3>
                        <p className="text-gray-600">
                          ${item.price} × {item.quantity}
                        </p>

                        <p className="text-green-600 font-semibold">
                          Total: $
                          {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            dispatch({
                              type: UPDATE_QUANTITY,
                              payload: {
                                id: item.id,
                                quantity: item.quantity - 1,
                              },
                            })
                          }
                          className="bg-red-500 hover:bg-red-600 text-white w-9 h-9 rounded-full text-xl"
                        >
                          -
                        </button>

                        <span className="font-bold text-lg">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            dispatch({
                              type: UPDATE_QUANTITY,
                              payload: {
                                id: item.id,
                                quantity: item.quantity + 1,
                              },
                            })
                          }
                          className="bg-green-500 hover:bg-green-600 text-white w-9 h-9 rounded-full text-xl"
                        >
                          +
                        </button>

                        <button
                          onClick={() =>
                            dispatch({
                              type: REMOVE_ITEM,
                              payload: { id: item.id },
                            })
                          }
                          className="ml-2 bg-gray-800 hover:bg-black text-white px-4 py-2 rounded-lg"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-8 border-t pt-5">
                <div className="flex justify-between text-xl font-semibold">
                  <span>Total Items</span>
                  <span>{state.totalItems}</span>
                </div>

                <div className="flex justify-between text-2xl font-bold text-green-600 mt-3">
                  <span>Total Amount</span>
                  <span>${state.totalAmount.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => dispatch({ type: CLEAR_CART })}
                  className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
                >
                  🗑 Clear Cart
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};