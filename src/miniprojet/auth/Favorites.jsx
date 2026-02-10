import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function Favorites() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const favorites = useSelector((state) => state.favorites.items);

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="favorites-page">
      <h2>❤️ Mes Favoris</h2>

      {favorites.length === 0 ? (
        <p>Aucun bien en favoris</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((item) => (
            <div key={item.id} className="property-card">
              <h3>{item.title}</h3>
              <p>{item.price} MAD</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
