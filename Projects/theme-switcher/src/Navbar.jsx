import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar" style={{
      display:"flex",
      justifyContent:"space-evenly",  
      alignItems:"center" 
    }}>
      <h3>{theme.toUpperCase()} MODE</h3>
      <button onClick={toggleTheme} className="btn">Change Theme</button>
    </nav>
  );
}

export default Navbar;
