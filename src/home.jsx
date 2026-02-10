import './home.css';
import Headerhome from './headerhome';
import Main1home from './main1home';
import Main2home from './main2home';
import { useEffect,useState } from 'react';

function Home(){
    const [ajouter,setAjouter] = useState(true);
    const [rendez,setRendez] = useState(false);
    const [ajoutText,setAjoutText] = useState("");
    const [ajoutDate,setAjoutDate] = useState("");
    const [message,setMessage] = useState("")
    // const [timeMess, setTimeMess] = useState("")
    const htlseveloca =() =>{
    let listrendez
    try{
    listrendez = JSON.parse(localStorage.getItem("rendez")) || [];
    }catch {
        console.error("error")
        listrendez = []
    }
    const newlist = [...listrendez,{id:Date.now(),ajoutText,ajoutDate,notified:false}];
    localStorage.setItem("rendez",JSON.stringify(newlist));
    setAjoutText("");
    setAjoutDate("");
    setMessage("le message a ete enrrgistre")
    setTimeout(() => {
    setMessage("");
    }, 3000);
    // setTimeout(()=> {
    //       setTimeMess(listrendez.map((e) => e.ajoutText))
    //       alert(timeMess)
          
    // },{ajoutDate})
}
    useEffect(() => {
    const interval = setInterval(() => {
    const list = JSON.parse(localStorage.getItem("rendez")) || [];

    const now = new Date().getTime();
   
    list.forEach((item) => {
      const eventTime = new Date(item.ajoutDate).getTime();
    // console.log(eventTime,now)
  
      // إذا وصل الوقت
      if (now >= eventTime && !item.notified) {
        // alert("⏰ وصل الموعد: " + item.ajoutText);
        
        // 🔊 تشغيل صوت المنبّه
        const audio = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=");
        audio.play();

        // 🔔 إظهار إشعار Notification
        if (Notification.permission === "granted") {
          new Notification("⏰ وصل الموعد!", {
            body: item.ajoutText,
            icon: "/icon.png" // اختياري
          });
        }
        // باش منرجعوش نكرّرو الإشعار
        item.notified = true;
        localStorage.setItem("rendez", JSON.stringify(list));
      }
    });
    }, 1000); // كل دقيقة

  return () => clearInterval(interval);
}, []);

   
    
    
   
   
    return(
        <>
        <Headerhome setRendez={setRendez} setAjouter={setAjouter} />
     
       {ajouter&& <Main1home message={message} htlseveloca={htlseveloca}
       ajoutDate={ajoutDate} setAjoutDate={setAjoutDate}
       ajoutText={ajoutText} setAjoutText={setAjoutText}/>}
       {rendez  && <Main2home />}
         
        </>
    )
}
export default Home;