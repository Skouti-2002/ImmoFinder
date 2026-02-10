import React from "react";
class Aficher extends React.Component{
    constructor(){
        super()
        
    }
    render(){
        const {forma} =this.props
        if (!forma || !(forma.ImageLivre instanceof File)) {
        return <p></p>;
        }
        return(
            <div>
                <ul>
                <li>{forma.idemtifiant}</li>
                <li>{forma.NomLivre}</li>
                <li>{forma.CategorieLivre}</li>
                <li>{forma.Description}</li>
                <li>{forma.AnneePublication}</li>
                <li>{forma.radio}</li>
                <li>{forma.checkbox? " ✔️ sélectionnée" : " ❌ non sélectionnée"}</li>
                </ul>
                <img src={URL.createObjectURL(forma.ImageLivre)} alt="Livre"/>
            </div>
        )
    }
}
export default Aficher; 