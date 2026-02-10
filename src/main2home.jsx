import { useState } from 'react';
import './main2home.css'
function Main2home(){
    const [sevd,setSevd] = useState(JSON.parse(localStorage.getItem("rendez")) || [])
 
    const htldlet =(id)=> {
        const  listdelt = JSON.parse(localStorage.getItem("rendez")) || [];
        const newlist = listdelt.filter((e)=> e.id !== id)
        localStorage.setItem("rendez",JSON.stringify(newlist))
        setSevd(newlist)
        
    } 
    
    return(
        <>
        <div className='main2'>
            {sevd.map((e,i) =>
            <div className='formation'key={i} >
                <div>
                    <h3>le rendez-vous:{e.ajoutText}</h3>
                    <h3>date et heure:{e.ajoutDate}</h3>
                </div>
                <button onClick={()=>htldlet(e.id)} className='delet'>delet</button>
            </div>
            )}
        </div>
        </>
    )
}
export default Main2home 