import { createSlice } from "@reduxjs/toolkit";
// ce slice gère les filtres de recherche pour les propriétés,
//  notamment la ville et le type de propriété
const filtersSlice = createSlice({
  //  Le nom du slice est "filters" et l'état initial contient
  //  les propriétés city et type, qui sont initialisées à des chaînes vides
  name: "filters",
  initialState: {
    city: "",
    type: "",
  },
  //  Les reducers définissent les actions pour mettre à jour les filtres
  reducers: {
    //  La fonction setCity met à jour le filtre de ville dans l'état
    setCity: (state, action) => { state.city = action.payload; },
    //  La fonction setType met à jour le filtre de type dans l'état
    setType: (state, action) => { state.type = action.payload; },
  },
});
//  Exporter les actions setCity et setType pour les utiliser dans les composants
export const { setCity, setType } = filtersSlice.actions;
//  Exporter le reducer du slice pour l'intégrer dans le store Redux
export default filtersSlice.reducer;
