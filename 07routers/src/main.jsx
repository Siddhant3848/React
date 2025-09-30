import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './Layout.jsx'
import Home from '../components/home/home.jsx'
import About from '../components/about/about.jsx'
import Contact from '../components/Contact/Contact.jsx'
import User from '../components/user/User.jsx'

// const router= createBrowserRouter([

//   {
//     path: '/',
//     element: <Layout/>,
//     children: [
//       {path:"",
//         element: <Home/>
//       },
//       {
//         path:"about",
//         element:<About/>
//       },
//       {
//         path:"contact",
//         element:<Contact/>
//       }
//     ]
//   }
// ])
//


//
//path and element to be loaded mention garnu paryo
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element = {<Layout/>}>
    <Route path='/home' element = {<Home/>}/>
    <Route path='about' element = {<About/>}/>
    <Route path='contact' element = {<Contact/>}/>
    <Route path='user/:userid' element = {<User/>}/>
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
