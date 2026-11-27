import { configureStore } from "@reduxjs/toolkit";
import itemesReducer from "./itemsSlice";
import suppliersReducer from "./suppliersSlices";
import movementsRudcer from "./movementsSlices";

export const store = configureStore ({
    reducer: {
        itemesReducer ,
        suppliersReducer ,
        movementsRudcer ,
    },
});