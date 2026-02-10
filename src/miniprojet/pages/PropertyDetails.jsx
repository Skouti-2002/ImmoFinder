import { MdVilla } from "react-icons/md";
import { BsGrid3X3Gap } from "react-icons/bs";
import { BiBed, BiShower, BiCar } from "react-icons/bi";
import { TbRulerMeasure } from "react-icons/tb";
import { BsCamera, BsMap } from 'react-icons/bs';
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import "../css/propertyDetails.css";
//ce composant affiche les détails d'une propriété 
export default function PropertyDetails() {
  // Récupérer l'ID de la propriété à partir des paramètres de l'URL
  const { id } = useParams();
  // Utiliser le hook useSelector pour accéder à la liste des propriétés
  //  dans le store Redux et trouver la propriété correspondante à l'ID
   const property = useSelector(
    (state) => state.properties.list.find((p) => p.id === Number(id))
  );
  // Si la propriété n'est pas trouvée, afficher un message d'erreur
  if (!property) return <p className="not-found">Property not found</p>;

  return (
    <div className="property-details">

      {/* Title + Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span> / <span>Properties</span> / <span>{property.title}</span>
      </div>

      {/* Gallery */}
      <div className="gallery">
        <div className="main-image">
          <img src={property.image} alt={property.title} />
          <div className="image-controls">
      <button className="control-btn camera-btn">
        <BsCamera />
      </button>
      <button className="control-btn map-btn">
        <BsMap />
      </button>
    </div>
        </div>
        <div className="thumbnails">
          {property.images?.map((img, i) => (
            <img key={i} src={img} alt={`thumb-${i}`} />
          ))}
        </div>
      </div>

      {/* Title + Price + Description */}
      <div className="title-price-desc">
        <h1>{property.title}</h1>
        <span className="price">{property.price} MAD / mois</span>
        <p className="description">{property.description}</p>
      </div>

      {/* Caractéristiques */}
      <div className="features-section">
        <h3>Caractéristiques :</h3>
        <ul className="features">
          <li>Superficie {property.size} m²</li>
          <li>Pièces {property.rooms}</li>
          <li>Salles de bain{property.bathrooms}</li>
          <li>Jardin {property.garden ? "Oui" : "Non"}</li>
        </ul>
      </div>

      {/* Aperçu */}
      <div className="overview">
        <h3>Aperçu</h3>
        <div className="overview-grid">
          <div>
            <span className="icon-label">
              <MdVilla className="icon" />
              ID
            </span>
            <p>{property.id}</p>
          </div>
          <div>
            <span className="icon-label">
              <BsGrid3X3Gap className="icon" />
              TYPE
            </span>
            <p>{property.type}</p>
          </div>
          <div>
            <span className="icon-label">
              <BiBed className="icon" />
              CHAMBRES
            </span>
            <p>{property.bedrooms}</p>
          </div>
          <div>
            <span className="icon-label">
              <BiShower className="icon" />
              SALLES DE BAINS
            </span>
            <p>{property.bathrooms}</p>
          </div>
          <div>
            <span className="icon-label">
              <BiCar className="icon" />
              GARAGES
            </span>
            <p>{property.garages}</p>
          </div>
          <div>
            <span className="icon-label">
              <TbRulerMeasure className="icon" />
              TAILLE
            </span>
            <p>{property.size} m²</p>
          </div>
        </div>
      </div>

      {/* Adresse */}
      <div className="address">
        <h3>Adresse</h3>
        <div className="address-grid">
          <div><span>Country</span><p>{property.country}</p></div>
          <div><span>Ville</span><p>{property.city}</p></div>
          <div><span>State</span><p>{property.state}</p></div>
          <div><span>Neighborhood</span><p>{property.neighborhood}</p></div>
        </div>
        <button
          className="maps-btn"
          onClick={() =>
            window.open(
              `https://www.google.com/maps?q=${property.localisation.lat},${property.localisation.lng}`,
              "_blank"
            )
          }
        >
          Open on Google Maps
        </button>

      </div>

      {/* Détails */}
      <div className="details">
        <h3>Détails</h3>
        <div className="details-grid">
          <div><span>ID</span><p>{property.id}</p></div>
          <div><span>Price</span><p>{property.price} MAD</p></div>
          <div><span>Type</span><p>{property.type}</p></div>
          <div><span>Status</span><p>{property.status}</p></div>
          <div><span>Label</span><p>{property.label || "-"}</p></div>
          <div><span>Rooms</span><p>{property.rooms}</p></div>
          <div><span>Bedrooms</span><p>{property.bedrooms}</p></div>
          <div><span>Bathrooms</span><p>{property.bathrooms}</p></div>
          <div><span>Size</span><p>{property.size} m²</p></div>
          <div><span>Garages</span><p>{property.garages}</p></div>
        </div>
      </div>

    </div>
  );
}