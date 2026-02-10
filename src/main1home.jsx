import './main1home.css'
function Main1home({message,ajoutText,setAjoutText,ajoutDate,setAjoutDate,htlseveloca}){
    return(
        <>
          <div className="main">
            <div>
                <label htmlFor="">le rendez-vous</label><br/>
                <input type="text" onChange={(e)=>setAjoutText(e.target.value)} value={ajoutText}/>
            </div> 
            <div style={{marginTop:"20px"}}>
                <label htmlFor="">date et heure</label><br/>
                <input type="datetime-local" onChange={(e)=>setAjoutDate(e.target.value)} value={ajoutDate} />
            </div>
            <p style={{color:"green"}} >{message}</p>
            <button onClick={htlseveloca} className='ajouter'>ajouter</button>
            
          </div>
        </>
    )
}
export default Main1home