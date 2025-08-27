import '../styles/navigation.css'
//import { Routes } from "react-router"
import {  useNavigate } from 'react-router-dom'



function Navigation(){

     const pltform = useNavigate()
     const lgin = useNavigate()


     const nav_platform= ()=> {
        pltform('/home')
     }
    const nav_login= ()=>{
        lgin('/login')
    }

    const platform = 'Platform'
    const login = 'Log in'

    return(
          <nav className='navigation'>
          <button   className='pg_platform'  onClick={nav_platform} >{platform}</button>
          <button   className='pg_login' onClick={nav_login}  >{login}</button>
          </nav>
    
    )
}

export default Navigation


 /*<div className='menu'>
            <h1 className='pg_aboutus'>{aboutus} </h1>
             <h1 className='pg_platform'> {platform} </h1>
        </div>*/