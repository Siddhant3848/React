import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function MyApp(){
  const username ="siddhant "
  //only evaluated expression(like username) can be written inside return expression in react 
  return (
    <div>
      <h1>Custom App! {username}</h1>
    </div>
  )
}
//the function like this Myapp(html) is parsed into object like in custom_react(js i.e in order to create a Dom tree) by some transpiler like babel 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyApp />
  </StrictMode>,
)
