import { useState } from "react"

export default function Counter(){
const[count,setcount] = useState(0);
const handleAdd =()=>{
const newCout=count+1;
setcount(newCout);
}


    const counterStyle={
        border:'2px solid pink'
    }
return(
<div style={counterStyle}>
<h3>count:{count}</h3>
    <button onClick={handleAdd}>add</button>




</div>


)


}