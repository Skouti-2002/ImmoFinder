import { Link } from "react-router-dom";
import "../css/dashbord.css";
//ce composant affiche le nom du site
//  et  Permettre de revenir à la page Home
export default function dashbord() {
  return (
    <div className="dashbord">
      <h3>IMMOfinder</h3>
      <ul className="menu">
        <li><Link to="/">Home</Link></li>
       </ul>
    </div>
  );
}

