import { Link } from "react-router-dom";
import "../css/PropertyCard.css";
// ce composant affiche les informations d'une propriété 
export default function PropertyCard({ property }) {
  return (
    <Link to={`/property/${property.id}`} className="property-card">
      
      <div className="image-box">
        <img src={property.image} alt={property.title} />

        <div className="badges">
          {property.featured && (
            <span className="badge featured">FEATURED</span>
          )}

          <span className="badge type">
            {property.type === "rent" ? "À LOUER" : "À VENDRE"}
          </span>

          {property.offer && (
            <span className="badge offer">OFFRE SPÉCIALE</span>
          )}
        </div>
      </div>

      <div className="content">
        <h3>{property.title}</h3>
        <p className="price">{property.price.toLocaleString()} DH</p>

        <div className="infos">
          <span>🛏 {property.bedrooms}</span>
          <span>🛁 {property.bathrooms}</span>
          <span>📐 {property.size} m²</span>
        </div>
      </div>

    </Link>
  );
}
