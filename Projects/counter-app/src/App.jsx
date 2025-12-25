import React, {useState} from "react";
import "./App.css"

function App() {
  const [counter, setCounter]= useState(0);

  return (
    <>
      <h2 style={{backgroundColor:"grey"}}>Count: {counter}</h2>
      <button className="clr" onClick={()=> setCounter(counter+1)}>Click +</button>
      <button className="clr2" onClick={()=> setCounter(counter-1)}>Click -</button> 
    </>
  );
}

export default App