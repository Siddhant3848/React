
import './App.css'
import { createBrowserRouter ,RouterProvider} from "react-router-dom";
import Dashboard from './components/Dashboard';
import Home from './components/Home';
import About from './components/About';
import Navbar from './components/Navbar';
import ParamComp from './paramComp';
import { Children } from 'react';
import Courses from './components/Courses';
import Mocktest from './components/Mocktest';
import Reports from './components/Reports';
//import Navbar from './components/Navbar';

const router =createBrowserRouter(
  [
    {
      path:"/",
      element:<div>
        <Navbar/>
        <Home/>
      </div>,
    },

    {
      path:"/about",
      element:<div>
        <Navbar/>
        <About/>
      </div>,
    },

      {     
      path:"/dashboard",
      element:
      <div>
        <Navbar/>
        <Dashboard/>
      </div>,

       //for nested routing children inside array
    children: [{
      path:'courses',  //these are children of dashboard so the url will be as /dashbord/Coursed
      element:<Courses/>
    },{
      path:'mock-tests',
      element:<Mocktest/>
    },{
      path:'reports',
      element:<Reports/>
    }
    ]
    },
//for creating a id path
    {
         path:"/student/:id",
         element:
         <div>
         <Navbar/>
         <ParamComp/>
         </div>
    },
   
  ]
) 

function App() {

  return (
    <>
      <RouterProvider router={router} />
      
     </>
  )
}

export default App