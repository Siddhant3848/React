import { useState, useCallback,useEffect,useRef} from 'react'

function App() {              //.....1.......
const [length, setLength] = useState(8);//to measure length. also default value starts from 8
const[numAllowed,setNumAllowed] =useState(false);//toggles for numbers allowed or not
const[charAllowed, setCharAllowed] =useState(false); //same as numbers
const[password, setPassword] =useState("");  


//using usecallback hook:-requires function and dependencies(parameters it depends upon)in form of array 


//............7.............useRef  hook => gives reference of any element to manipulate it.
const passwordRef =useRef(null)  //takes reference of a password

//.......2........ useCallback(function,dependencies = array of variables,states(length,numAllowed,charAllowed,setSPassword))
const PasswordGenerator = useCallback(()=>{
  let pass =""                                                      //stores password
  let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"  //used for random selection

  if(numAllowed) str+="0123456789"                                 //if numbers or characters are allowed 
  if(charAllowed) str+="!#$%&'()*+,-./:;<=>?@[]^_`{|}~"            //append them

  for(let i=1;i<length;i++){                                     //loop runs till length and selects random 
    let char =Math.floor(Math.random() *str.length+1)            //charater 
    pass += str.charAt(char)                                     //charat method selects text
  }

  setPassword(pass)                      
},[length ,numAllowed ,charAllowed ,setPassword])//.......array of dependencies


//..........7.............runs only with change in dependency "password"
const copyPasswordToClipboard =useCallback(()=>{
  passwordRef.current?.select();                         //to give some effect that password was copied 
  passwordRef.current?.setSelectionRange(0,100)          //highlights on copying 
  //range selects first 100 characters 
  window.navigator.clipboard.writeText(password)         //to copy to clipboard
},[password])


//useeffect hook ......6....................useEffect(callback(),dependency_array[])
//useEffect renders when there is change in dependencies(stores them in cache) 
useEffect(()  => {PasswordGenerator()},[length,numAllowed,charAllowed,PasswordGenerator])

  return (                  
     <div className="w-full max-w-md mx-auto shadow-md rounded-xl px-4 my-8 text-cyan-500 bg-gray-600">
      <h1 className="text-white text-center">Password Generator</h1>  {/**/} {/*for header*/}
      <div className="flex shadow-rounded-full overflow-hidden mb-4">
      <input                                     // {/*...............3................ */}
type="text"
value={password}           
className='outline-none w-full py-1 px-3'
placeholder='password'
readOnly             
ref ={passwordRef}
/>


{/*.........4................copy button*/}
<button
onClick={copyPasswordToClipboard}    // this copyPass method is used for 
className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-blue-600'>Copy
</button>
  </div>

  <div className='flex text-sm gap-x-2'>          {/*.....5...................For range input*/}
   <div className='flex items-centergap-x-1'>
    <input
     type="range" 
     min={6}
     max={100}
     value={length}
     className='cursor-pointer'
     onChange={(e)=>{setLength(e.target.value)}}
     />
     <label >Length: {length}</label>
   </div>

   {/*for checkbox*/}
   <div className='flex items-center gap-x-1'></div>
   <input
     type="checkbox"
     defaultChecked={numAllowed}
     id="numberInput" 
     onChange={()  => {
        setNumAllowed((prev) => !prev);//flipping values for checkbox
     }} 
     />
     <label htmlFor="numberInput">Numbers</label>
     
     
     <input
     type="checkbox"
     defaultChecked={charAllowed}
     id="characterInput" 
     onChange={()  => {
        setCharAllowed((prev) => !prev);//flipping values form previous value if setcharAllowed(true), it does not toggle
     }} 
     />
     <label htmlFor="charaterInput">Characters</label>
  </div>
</div>

    
  )
}

export default App
