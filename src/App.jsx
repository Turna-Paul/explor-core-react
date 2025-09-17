import Counter from './component'
import Batsman from './batesman'
import './App.css'

function App() {
  function handleClick(){
    alert('i am clickesd')
  }

 // arrow function////////// diya ata korra hossa 

 const handleClick3 =()=>{
  alert('clicked 3')
 }

 const handleAdd5 =(num)=>{
  const newNum =num+5;
  alert(newNum);
 }

  return (
    <>

      <h3>Vite + React</h3> 
<Batsman></Batsman>
<Counter></Counter>


<button onClick={handleClick}>click me</button>
<button onClick={function handleClick2(){
  alert('clicked 2')
}}>click me2</button>
<button onClick={handleClick3}>click me3</button>
<button onClick={()=>alert('click 4')}>click me 4</button><button onClick={()=>handleAdd5(30)}>click add 5</button>



      
    </>
  )
}

export default App
