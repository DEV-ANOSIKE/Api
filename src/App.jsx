import { useState, useEffect } from "react";
export default function App(){
  const [id, setid] = useState(null);
  const [advice, setadvice] = useState(null);
 
 




  async function fetchAdvice(){
    const responsefromtherequest = await fetch('https://api.adviceslip.com/advice');
    const jsondata = await responsefromtherequest.json();
    setid(jsondata.slip.id);
    setadvice(jsondata.slip.advice);
   
  }


  useEffect(()=> {
    fetchAdvice()
  },[])


  return(
    <div>
      <span>Slip ID: {id} </span>
      <span>Slip ADVICE: {advice} </span>
     
    </div>
  )
}