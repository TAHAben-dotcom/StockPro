import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./itemsSlice";
import suppliersReducer from "./suppliersSlices";
import movementsReducer from "./movementsSlices";

export const store = configureStore({
  reducer: {
    items: itemsReducer,
    suppliers: suppliersReducer,
    movements: movementsReducer,
  },
});