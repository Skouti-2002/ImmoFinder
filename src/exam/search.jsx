import React from "react";
export default class Search extends React.Component{
    constructor(){
        super()
        this.state={
            search:"",
        }
        
    }
    handleSubmit=(e)=>{
        e.preventDefault();
        this.props.refrech(this.state.search)
    }
    render(){
        
        return(
            <>
            <form onSubmit={this.handleSubmit}> 
            <input type="text" onChange={(e)=>this.setState({search:e.target.value})} value={this.state.search}/>
            <button type="submit">submit</button>
            </form>
           
            </>
        )
    }
}
