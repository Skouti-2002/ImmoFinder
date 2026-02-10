import React, { useState } from "react"
const AddArticle = ({ saveArticle }) => {
const [article, setArticle] = useState({})
//la fonctionhandleArticleData est utilisée pour récupérer 
// les données saisies dans les champs du formulaire et
// les stocker dans l'état local du composant
const handleArticleData = e => {
setArticle(
{...article,
[e.target.id]: e.target.value,}
)
}
//la fonction addNewartile récupère les informations saisies par 
// l'utilisateur empéche le rechargement de la page et envoie 
// le nouvel article à redux afin qu'il soit stocké dane l'état
// global de l'application
const addNewArticle = (e) => {
e.preventDefault()
saveArticle(article)
setArticle({title:"",body:""})
 
}
return (
<form onSubmit={addNewArticle} className="add-article">
<input
type="text"
id="title"
placeholder="Title"
onChange={handleArticleData}
/>
<input
type="text"
id="body"
placeholder="Body"
onChange={handleArticleData}
/>
<button>Add article</button>
</form>
)
}
export default AddArticle