import React from "react";
import Search from "./search"
class Aficher extends React.Component{
    constructor(){
        super()
        this.state={
            livre:[],
            Searchliv:[]
        }
    }
    componentDidMount(){
        fetch('https://freejson.com/api/livres')
            .then(res => res.json())
            .then(data => this.setState({livre:data}))
    }
    refrech =(cat)=>{
       const serch = this.state.livre.filter((e)=> e.categorie.nomC === cat)
       this.setState({Searchliv:serch})
    }
    render(){
        
        return(
            <>
            <Search refrech={this.refrech}/>
            </>
        )
    }
}
export default Aficher