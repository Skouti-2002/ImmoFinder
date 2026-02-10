import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import PropertyDetails from "./pages/PropertyDetails";
import "./css/app.css";
import Dashbord from "./components/dashbord";
import Home from "./pages/Home";
// ce composant est relationné à la configuration de l'application
//  il intègre le store Redux et définit les routes pour les différentes pages
function App() {
    
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Dashbord  />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
         </Routes>
  
        </BrowserRouter>
    </Provider>
  );
}
export default App;

