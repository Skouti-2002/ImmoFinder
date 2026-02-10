import './headerhome.css'
function Headerhome({setRendez,setAjouter}){
    return(
        <>
           <div className='header'>
                <h3>REMINDER</h3>
                <div>
                    <p onClick={()=>{setAjouter(true),setRendez(false)}} >ajouter un rendez-vous</p>
                    <p onClick={()=>{setAjouter(false),setRendez(true)}}>rendez-vous</p>
                </div>
           </div>
           
        </>
    )
}
export default Headerhome