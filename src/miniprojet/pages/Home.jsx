import "../css/home.css"
import { useSelector } from "react-redux";
import { setCity, setType } from "../features/filtersSlice";
import { useDispatch } from "react-redux";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import Footer from "../components/Footer";
// ce composant affiche la page d'accueil avec les filtres
//  de recherche et les cartes de propriétés
export default function Home() {
  //  Utiliser le hook useDispatch pour envoyer des actions au store Redux
   const dispatch = useDispatch();
  //  Appliquer les filtres pour obtenir la liste des propriétés à afficher
  const { list } = useSelector((state) => state.properties);
  //  Récupérer les valeurs des filtres de ville et de type depuis le store Redux
  const { city, type } = useSelector((state) => state.filters);
  //  Filtrer la liste des propriétés en fonction des filtres sélectionnés
  const filtered = list.filter(
    (p) => (city === "" || p.city === city) && (type === "" || p.type === type)
  );

  return (
    <div>
      <SearchBar
        city={city}
        type={type}
        //  Envoyer les actions pour mettre à jour les filtres
        //  de ville et de type dans le store Redux
        setCity={(val) => dispatch(setCity(val))}
        setType={(val) => dispatch(setType(val))}
      />
      <div className="cards">
        {filtered.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
      <Footer/>
    </div>
  );
}


