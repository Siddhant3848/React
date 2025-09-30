import React, { createContext,useState } from "react"
import ChildA from "./components/ChildA";
import './App.css'

 //step1: create context
//  const UserContext =createContext();
   //step2: wrap every child(which needs to consume) inside a provider(child A in this case)
 //step4: consume within consumer(child A,child B ,child C)
const ThemeContext = createContext();
function App() {
//  const[user, setUser]= useState({name:"jack"});
   const[theme, setTheme]=useState('light');


  return(
<ThemeContext.Provider value={{theme,setTheme}}>
  <div id="container" style={{backgroundColor:theme==='light'?"powder-blue":"black"}}>
  <ChildA/>

  </div>
</ThemeContext.Provider>
//  <>
//  {/* step3: provide context(pass value) */}

//   <UserContext.Provider value={user}> 
//  <ChildA /> 
//  {/*       since A>>B &C SO all are wrapped */}
//   </UserContext.Provider>
//  </>
  );
}

export default App;
// export {UserContext};
export {ThemeContext}