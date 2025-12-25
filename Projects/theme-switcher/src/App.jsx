import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import Navbar from "./Navbar";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <>
    <div className={`app ${theme}`}>
      <h2 
      style={{
        backgroundColor:"goldenrod",
        textAlign:"center",
        padding:"5px"

      }}>Theme Toogle Project</h2>
      <p 
      style={{
        textAlign:"center",
        backgroundColor:"skyblue",
        margin:"50px"
        }}>Based on Context API</p>
      <Navbar />
    </div>
    </>
  );
    
}

export default App;
