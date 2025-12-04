// import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

  let foodItems=['Roti','Daal','Rice','Green Vegetables','Salad','Milk','Fruits','Ghee'];
  return (
    <>
      <h1>Healthy Foods</h1>
      <ul className="list-group">
        {foodItems.map(item=><li key={item} className="list-group-item kg-item">{item}</li>)}
        
        
      </ul>
    </>
  );
}

export default App;
