import { useState } from "react"
function App() {

  const [color,setColor] = useState("MediumSeaGreen") //default color
  
  return (
    <>
  <div className="w-full h-screen duration-200"
  style={{backgroundColor:color}}        //inline css in jsx
  >

    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-2 px-2">
      

      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-full">

<button 
onClick={()=> setColor("red")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor: "red"}}           
>Red</button>

<button 
onClick={()=> setColor("green")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor: "green"}}
>Green</button>

<button 
onClick={()=> setColor("mediumpurple")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor: "mediumpurple"}}
>Mediumpurple</button>

<button 
onClick={()=> setColor("Powderblue")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor:"#B0E0E6"}}
>PowderBlue</button>

<button 
onClick={()=> setColor("Aquamarine")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor: "Aquamarine"}}
>Aquamarine</button>

<button 
onClick={()=> setColor("cyan")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor: "Cyan"}}
>cyan</button>

<button 
onClick={()=> setColor("PeachPuff")}
className="outline-none px-4 py-1 rounded-full  text-white shadow-lg" 
style={{backgroundColor: "PeachPuff"}}
>PeachPuff</button>
</div>
    </div>

  </div>
    </>
  )
}

export default App
