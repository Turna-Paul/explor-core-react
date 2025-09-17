import { useState } from "react"

export default function Batsman(){
    const[runs,setRuns]=useState(0);
    const[sixes,setSixes]=useState(0);
    const handlSingle=()=>{
        const updateRuns=runs+1;
        setRuns(updateRuns);
    }
    const handleSix=()=>{
        const updateRuns=runs+6;
        const updateSixes=sixes+1;
        setSixes(updateSixes);
        setRuns(updateRuns);
    }

    return(
<div>
    <h3>player:bangala Batsman</h3>
    <p><small>Six:{sixes}</small></p>
    {
        runs>50 && <p>you score:50</p>
    }
    <h1>score:{runs}</h1>
    <button onClick={handlSingle}>singles</button>
    <button>four</button>
    <button onClick={handleSix}>six</button>
</div>

    )
}