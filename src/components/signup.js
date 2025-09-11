
import { useNavigate } from "react-router-dom";
import Button from "./button";
import Input from "./input";
import { useState } from "react";
import Header from "./header";




function SignUpForm(){


        
      const nav = useNavigate()

     const navigate= ()=>{
        //nav('/login.js')
        nav('/')
        
     }
       

     const [formData, setFormData] = useState({
    firstname: '',
    secondname: '',
    username: '',
    email: '',
    phonenumber: '',
    password: '',
    confirmpassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // First name validation
    if (!formData.firstname) {
        newErrors.firstname = 'Name is required';
    } else if (!"".test((formData.firstname))) {
        newErrors.firstname = 'Name should not be empty'
    }

    //Second name validation
    if (!formData.secondname) {
        newErrors.secondname = 'Secondname is required'
    } else if(!"".test((formData.secondname))){
        newErrors.secondname = 'Second name should not be empty'
    }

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
   
    //confirmpassword validation
    if (formData.confirmpassword) {
      newErrors.confirmpassword = 'Password is required';
    } else if (formData.confirmpassword.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } //else if (! confirmpassword=== password.test((formData.confirmpassword)) )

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
      console.log('Sign Up successful:', formData);
      alert('Sign Up successful!');
    } catch (error) {
      console.error('Sign Up failed:', error);
    } finally {
      setLoading(false);
    }
  };

     

      return(
      <div > 
               <Header/>

          <div className='form' >
            <form onSubmit={handleSubmit} className="signup-form">
                <div className="form-header">
                    <h1 onClick={navigate} className='homebtn'>
                    <span className="btn-icon">🚀</span> Home</h1>
                </div>
         
               <div className="form-fields">

                      <Input
                         type="text"
                         placeholder="Enter your first name"
                         value={formData.firstname}
                         onChange={handleInputChange('firstname')}
                         error={errors.firstname}
                         required
                      >
                      </Input>
                      <Input 
                         type="text"
                         placeholder="enter your second name" 
                         value={formData.secondname}
                         onChange={handleInputChange('secondname')}
                         error={errors.secondname}
                         required  >
                      </Input>

                      <Input
                         type="text"
                         placeholder="Enter your username"
                         value={formData.username}
                         onChange={handleInputChange('username')}
                         error={errors.username}
                          required
                      />
                      <Input
                         type="numbers"
                         placeholder="Enter your phonenumber"
                         value={formData.phonenumber}
                         onChange={handleInputChange('phonenumber')}
                         required
                      >
                      </Input>
                      <Input
                         type="email"
                         placeholder="Enter your email"
                         value={formData.email}
                         onChange={handleInputChange('email')}
                         error={errors.email}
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

                     <Input
                         type="password"
                         placeholder="Confirm your password"
                         value={formData.confirmpassword}
                         onChange={handleInputChange('confirmpassword')}
                         error={errors.confirmpassword}
                         required
                     />
               </div>

               <div className="form-fields">
                    <label
                      type="text"
                      placeholder="Enter your firstname"
                      value={formData.firstname}
                      onChange={handleInputChange('firstname')}
                      error={errors.firstname}
                      required
                    />

                    <label
                      type="text"
                      placeholder="Enter your secondname"
                      value={formData.secondname}
                      onChange={handleInputChange('secondname')}
                      error={errors.secondname}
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
                      type="numbers"
                      placeholder="Enter your phonenumber"
                      value={formData.phonenumber}
                      onChange={handleInputChange('phonenumber')}
                      //error={errors.phonenumber}
                      required
                    />

                    <label
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      error={errors.email}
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
                    <label
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmpassword}
                      onChange={handleInputChange('confirmpassword')}
                      error={errors.confirmpassword}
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
                      Sign Up
                   </Button>
                </div>


                <div className="form-footer">
                   <p>Alred have an account? <a href='/login' onClick={navigate}> Login </a>  </p>
                </div>
           </form>
         </div>  
      </div>



)}

export default SignUpForm