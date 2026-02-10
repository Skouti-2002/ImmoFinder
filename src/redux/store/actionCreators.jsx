import*as actionTypes from "./actionTypes"

// un action creator est une fonction qui permet
// de créer des action redux de manière centralisée
// et organisée facilitant la communication entre 
// les composants React et le reducer
export const addArticle =(article)=>{
    return{
        type:actionTypes.ADD_ARTICLE,article,
    }
}