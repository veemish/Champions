//import React, {useState, useEffect} from "react"
//import {Placeholder} from 'react'
import { useNavigate } from 'react-router-dom'




function LogInForm(){
   
        const nav = useNavigate()

     const navigate= ()=>{
        nav('/App')
     }




    return(
        <div>
            <h1 onClick={navigate}>Home</h1>
         <label>
            Email or UserName
            <input name="email or username"></input>
        </label>

        <label>
              Password
              <input name="Password"></input>
        </label>

        <button> login</button>
        </div>
        
        
    )
}


export default LogInForm