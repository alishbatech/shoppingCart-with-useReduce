# 🛒 React Shopping Cart

A responsive Shopping Cart application built with React and Tailwind CSS to practice state management using the "useReducer" Hook.

Users can add courses to the cart, update quantities, remove items, clear the cart, and view automatically calculated totals.

## 🚀 Features

- 📦 Display available courses
- ➕ Add courses to cart
- 🔢 Increase and decrease quantity
- 🗑️ Remove individual items
- 🧹 Clear the entire cart
- 💰 Automatically calculate total amount
- 🔢 Automatically calculate total items
- 📱 Responsive UI with Tailwind CSS
- ⚡ Cart state management with "useReducer"

## 🧠 What I Practiced

- "useReducer()" Hook
- Reducer functions
- Initial state
- Action types
- "dispatch()"
- Action "payload"
- "switch" statements
- Immutable state updates
- Spread operator ("...")
- "map()"
- "filter()"
- "findIndex()"
- "reduce()"
- Conditional rendering
- Event handling
- Tailwind CSS

## 🔄 How "useReducer" Works

The cart state is managed using:

const [state, dispatch] = useReducer(reducer, initialState);

Initial State

const initialState = {
  items: [],
  totalAmount: 0,
  totalItems: 0,
};

The state stores:

- "items" → Products currently in the cart
- "totalAmount" → Total price of all products
- "totalItems" → Total quantity of products

Actions

The reducer handles four actions:

ADD_ITEM
REMOVE_ITEM
UPDATE_QUANTITY
CLEAR_CART

When a user performs an action, "dispatch()" sends an action to the reducer.

For example:

dispatch({
  type: ADD_ITEM,
  payload: product,
});

The "type" tells the reducer what action to perform, while the "payload" provides the data needed for that action.

## 🔁 Application Flow

User Interaction
      ↓
dispatch(action)
      ↓
Reducer receives state + action
      ↓
switch(action.type)
      ↓
State is updated
      ↓
React re-renders the UI

## 🧮 Total Calculation

"reduce()" is used to calculate the cart totals.

Total Amount

updatedItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

Total Items

updatedItems.reduce(
  (total, item) => total + item.quantity,
  0
);

## 🛠️ Technologies Used

- React
- JavaScript (ES6+)
- Tailwind CSS
- JSX
- React Hooks
- useReducer

## 📁 Project Structure
```this
shopping-cart/
│
├── src/
│   ├── ShoppingCart.jsx
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```
## ▶️ Getting Started

Clone the repository:

git clone <https://github.com/alishbatech/shoppingCart-with-useReduce>

Navigate to the project:

cd shopping-cart

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local development URL shown in your terminal.

## 🎯 Learning Goal

The main goal of this project was to understand how "useReducer" can manage multiple related state updates in a structured way.

The core flow of the application is:

Action → Dispatch → Reducer → New State → UI Update

### 👩‍💻 Author

   Alishba Shahid

Software Engineering Student | React Developer in Progress

Built as part of my React learning journey to strengthen my understanding of state management with "useReducer", JavaScript array methods, and Tailwind CSS.