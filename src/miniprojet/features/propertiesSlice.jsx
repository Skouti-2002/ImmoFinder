import { createSlice } from "@reduxjs/toolkit";
import propertiesData from "../data/propertiesData";
// ce slice gère les données des propriétés,
//  en les initialisant à partir d'un fichier de données statique
const propertiesSlice = createSlice({
  //  Le nom du slice est "properties" et l'état initial contient
  //  une liste de propriétés importée depuis un fichier de données
  name: "properties",
  initialState: {
    list: propertiesData,
  },
  // reducers: {},
});
//  Exporter le reducer du slice pour l'intégrer dans le store Redux
export default propertiesSlice.reducer;
