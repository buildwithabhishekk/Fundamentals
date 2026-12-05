import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter/counter-slice.js";

// Renting a store
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
