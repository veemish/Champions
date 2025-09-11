//import React, {useState, useEffect} from "react"
//import React, {useState} from 'react'
//import {Placeholder} from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './button'
import Input from './input'
import { useState } from 'react'
import Header from './header'
import   '../styles/login.css'



function LogInForm(){
   
        const nav = useNavigate()

     const navigate= ()=>{
        nav('/')
     }
       

     const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Username validation
    if (!formData.username) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Login successful:', formData);
      alert('Login successful!');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

     

      return(
      <div > 
               <Header/>

          <div className='form' >
            <form onSubmit={handleSubmit} className="login-form">
                <div className="form-header">
                    <h1 onClick={navigate} className='homebtn'>
                    <span className="btn-icon">🚀</span> Home</h1>
                </div>
         
               <div className="form-fields">
                     <Input
                         type="email"
                         placeholder="Enter your email"
                         value={formData.email}
                         onChange={handleInputChange('email')}
                         error={errors.email}
                         required
                      />

                      <Input
                         type="text"
                         placeholder="Enter your username"
                         value={formData.username}
                         onChange={handleInputChange('username')}
                         error={errors.username}
                          required
                      />

                     <Input
                         type="password"
                         placeholder="Enter your password"
                         value={formData.password}
                         onChange={handleInputChange('password')}
                         error={errors.password}
                         required
                     />
               </div>

               <div className="form-fields">
                    <label
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      error={errors.email}
                      required
                    />

                    <label
                      type="text"
                      placeholder="Enter your username"
                      value={formData.username}
                      onChange={handleInputChange('username')}
                      error={errors.username}
                      required
                    />

                    <label
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleInputChange('password')}
                      error={errors.password}
                      required
                    />
               </div>  

               <div className="form-actions">
                    <Button
                     type="submit"
                     variant="primary"
                     loading={loading}
                     disabled={loading}
                     >
                      Sign In
                   </Button>
                </div>


                <div className="form-footer">
                   <p>Don't have an account? <a href='/signup' onClick={navigate}> Sign up </a>  </p>
                </div>
           </form>
         </div>  
      </div>

      )
  


      }

export default LogInForm


          /*
                  <p>Don't have an account? <a href="" className="link">Sign up</a></p>
          
          return(
              -------------  might need this maybe
            <h2>Welcome to Young Champions! 🎮</h2>
           <p>Let's play and learn together! </p>
         ----------------
           {/**<div>
            <h1 onClick={navigate}>Home</h1>
         <label>
            Email or UserName
            <input name="email or username"></input>
         </label>

        ----- Removed This -------
          <div className="form-fields">
        <Input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleInputChange('email')}
          error={errors.email}
          required
        />

        <Input
          type="text"
          placeholder="Enter your username"
          value={formData.username}
          onChange={handleInputChange('username')}
          error={errors.username}
          required
        />

        <Input
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleInputChange('password')}
          error={errors.password}
          required
        />
      </div>

      <div className="form-fields">
        <label
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleInputChange('email')}
          error={errors.email}
          required
        />

        <label
          type="text"
          placeholder="Enter your username"
          value={formData.username}
          onChange={handleInputChange('username')}
          error={errors.username}
          required
        />

        <label
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleInputChange('password')}
          error={errors.password}
          required
        />
      </div>

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          disabled={loading}
        >
          Sign In
        </Button>
      </div>




        ----------------------------

        <label>
              Password
              <input name="Password"></input>
        </label>

        <button> login</button>
        </div> }
        


 

  /*return (
    <form onSubmit={handleSubmit} className="login-form">
      <div className="form-header">
        <h2>Welcome to Young Champions! 🎮</h2>
        <p>Let's play and learn together! </p>
      </div>

      <div className="form-fields">
        <Input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleInputChange('email')}
          error={errors.email}
          required
        />

        <Input
          type="text"
          placeholder="Enter your username"
          value={formData.username}
          onChange={handleInputChange('username')}
          error={errors.username}
          required
        />

        <Input
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleInputChange('password')}
          error={errors.password}
          required
        />
      </div>

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          disabled={loading}
        >
          Sign In
        </Button>
      </div>

      <div className="form-footer">
        <p>Don't have an account? <a href="#" className="link">Sign up</a></p>
      </div>
    </form>
        
        
    )*/



   /*  
        const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: ''
    });
     const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false); */