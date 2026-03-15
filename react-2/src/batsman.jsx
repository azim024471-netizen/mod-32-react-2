import { useState } from "react";

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const single = ()=>{
        const updatedRun = runs+1;
        setRuns(updatedRun)
    }
    const four = ()=>{
        const updatedRun = runs+4;
        setRuns(updatedRun)
    }
    const six = ()=>{
        const updatedRun = runs+6;
        const updateSixes = sixes+1;
        setSixes(updateSixes);
        setRuns(updatedRun)
    }


    return(
        <>
         <div>
              <h3>Player : Azim</h3>
              {runs >= 50 && <p>Congrats You scored Fifty !!!</p>}
              <h1>Score : {runs}</h1>
              <p><small>six : {sixes}</small></p>
              <button onClick={single}>Singles</button>
              <button onClick={four}>Four</button>
              <button onClick={six}>Six</button>
         </div>
        
        
        
        </>    )
}