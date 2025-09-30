import React from 'react'
import Home from './Home'
import About from './About'
import Dashboard from './Dashboard'
import { NavLink } from 'react-router-dom'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div>
             
        <ul style={{listStyle:"none", display:'flex',justifyContent:'space-between'
        }}>
            <li>          
              {/* className has a boolean flag called "isActive" by default which is true if the page is active otherwise false.we can use this flag to style the page whenever active  for example as in above inline css*/}
                <NavLink to='/' className={({isActive})=> isActive ?"active-link":"" 
                    
                  
                }> Home </NavLink>    
            </li>
            <li>
            <NavLink to='/about'>About</NavLink>
            </li>

            <li>
            <NavLink to='/dashboard'>Dashboard</NavLink>
            </li>

        </ul>
    </div>
  )
}

export default Navbar