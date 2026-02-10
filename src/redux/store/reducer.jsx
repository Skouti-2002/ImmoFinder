import * as actionTypes from "./actionTypes"
const initialState = {
articles: [
{ id: 1, title: "post 1", body: "Quisque cursus, metus vitae pharetra" },
{ id: 2, title: "post 2", body: "Quisque cursus, metus vitae pharetra" },
],
}
// le reducer recoit une action analyse son type et retourne 
// un nouvel état sans modifier l'ancien 
const reducer = (state = initialState, action) => {
   switch(action.type){
        case actionTypes.ADD_ARTICLE:
        { const newArticle = {
                id:Math.random(),
                title:action.article.title,
                body:action.article.body
        }
        return{
            ...state,
            articles:state.articles.concat(newArticle),
        } }
    }
   return state
}
export default reducer