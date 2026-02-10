import "../css/searchbar.css"
// ce composant affiche les filtres de recherche pour la ville et
//  le type de propriété
export default function SearchBar({ city, type, setCity, setType }) {
  return (
    <div className="search">
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">City</option>
        <option value="Kenitra">Kenitra</option>
        <option value="Oujda">Oujda</option>
        <option value="Casablanca">Casablanca</option>
        <option value="Rabat">Rabat</option>
        <option value="Marrakech">Marrakech</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Type</option>
        <option value="rent">LOUER</option>
        <option value="sale">VENDRE</option>
      </select>
    </div>
  );
}
