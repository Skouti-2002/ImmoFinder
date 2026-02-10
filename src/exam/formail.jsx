import React from "react";
// import Aficher from "./aficher";
import Aficher from "./aficherapi";

export default class Formail extends React.Component{
    constructor(){
        super()
        this.state={
            idemtifiant:"",
            NomLivre:"",
            CategorieLivre:"",
            Description:"",
            AnneePublication:"",
            ImageLivre:null,
            radio:"",
            checkbox:false,
            livre:null
        }

    }
    handlerSubmit=(e)=>{
        e.preventDefault();
        this.setState({
            livre:{
                idemtifiant:this.state.idemtifiant,
                NomLivre:this.state.NomLivre,
                CategorieLivre:this.state.CategorieLivre,
                Description:this.state.Description,
                AnneePublication:this.state.AnneePublication,
                ImageLivre:this.state.ImageLivre,
                radio:this.state.radio,
                checkbox:this.state.checkbox,
             }
        })
         
    }

    render(){
        return(
            <>
            <form onSubmit={this.handlerSubmit}>
                idemtifiant:
                <input type="datetime-local" onChange={(e)=>this.setState({idemtifiant:e.target.value})}  /><br/>
                Nom Livre:
                <input type="text" onChange={(e)=>this.setState({NomLivre:e.target.value})}  /><br/>
                Categorie Livre:
                <select  onChange={(e)=>this.setState({CategorieLivre:e.target.value})}  >
                    <option value="IN">IN</option>
                    <option value="FR">FR</option>
                    <option value="AR">AR</option>
                    <option value="EN">EN</option>
                </select><br/>
                Description:
                <textarea name="" id="" onChange={(e)=>this.setState({Description:e.target.value})}  ></textarea><br/>
                Annee de Publication:
                <input type="date" onChange={(e)=>this.setState({AnneePublication:e.target.value})} /><br/>
                Image Livre:
                <input type="file" accept="image/*" onChange={(e)=>this.setState({ImageLivre:e.target.files[0]})}  /><br/>
                radio1
                <input type="radio" name="radio" value="radio1"  checked={this.state.radio=="radio1"} onChange={(e)=>this.setState({radio:e.target.value})} /><br/>
                radio2
                <input type="radio" name="radio" value="radio2" checked={this.state.radio=="radio2"} onChange={(e)=>this.setState({radio:e.target.value})} /><br/>
                checkbox
                <input type="checkbox"  checked={this.state.checkbox} onChange={(e)=>this.setState({checkbox:e.target.value})} /><br/>
                <button type="submit">valider</button>
            </form>
             
                {/* <Aficher forma={this.state.livre}/>  */}
                <Aficher/>
                
           
        </>)
    }
}