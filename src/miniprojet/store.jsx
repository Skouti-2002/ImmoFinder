// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import propertiesReducer from "./features/propertiesSlice";
import filtersReducer from "./features/filtersSlice";
// ce fichier configure le store Redux en combinant
//  les reducers pour les propriétés et les filtres
export const store = configureStore({
  reducer: {
    properties: propertiesReducer,
    filters: filtersReducer,
  },
});
