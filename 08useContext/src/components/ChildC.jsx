import React, { useContext } from "react";
// import { UserContext } from "../App"; // Import context
import { ThemeContext } from "../App";
const ChildC = () => {
  // const user = useContext(UserContext); // Correctly consume context


 const {theme,setTheme} = useContext(ThemeContext);
  function handleClick() {
      setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    }
  

  return (
    <div>
      {/* Hello, {user.name}! */}
      <button onClick={handleClick}>
        change theme
      </button>
    </div>
  );
};

export default ChildC;
 