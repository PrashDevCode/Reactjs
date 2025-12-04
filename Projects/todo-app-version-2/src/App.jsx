import AppName from "./Components/AppName";
import AddTodo from "./Components/AddTodo";
// import TodoItem1 from "./Components/TodoItem1";
import TodoItem2 from "./Components/TodoItem2";
import TodoItem from "./Components/TodoItem";
import "./App.css";

function App() {

  return ( 
  <center className="todo-container">
   <AppName/>
   <AddTodo/>
   <div className="items-container">
   <TodoItem todoDate="" todoName=""></TodoItem>
   </div>
   
    
  </center> 
   );
}

export default App
