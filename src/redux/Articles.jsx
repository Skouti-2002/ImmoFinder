import React from "react"
import {connect} from "react-redux"
import Article from "./Article"
import AddArticle from "./AddArticle"
import { addArticle } from "./store/actionCreators"
const Articles = ({articles,saveArticle}) =>(

 
<div>
<AddArticle saveArticle={saveArticle} />
{articles.map(article => (
<Article key={article.id} article={article} />
))}
</div>)
//une fonction qui permet au component de récupérer des données du store 
// et de les recevoir sous frome de props
const mapStateToProps =state =>{
    return{
        articles:state.articles,
    }
}
//crée une fonction que le component peut utilier pour envoyer 
//une action au store pour modifier l'état
const mapDispatchToProps= dispatch=>{
    return{
        saveArticle:article=>dispatch(addArticle(article)),
    }
}
export default connect(mapStateToProps,mapDispatchToProps)(Articles)