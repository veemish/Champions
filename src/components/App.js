
import { BrowserRouter, Routes, Route, } from "react-router-dom";
import '../styles/App.css'
import LandingPage from './landingpage'
import Home from './home'
import LogInForm from "./login";
import SignUpForm from "./signup";

function App() {
  return (

    <div className="App">
  
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage/>}   />
      <Route path='/home' element={<Home/>}  /> 
    <Route path='/login' element={ <LogInForm/> }  />
    <Route path="/signup" element={<SignUpForm/>}/>
    
    </Routes>
    </BrowserRouter>



   
    </div>
     
   
    
  
  )
}

export default App;


/*   <Route path='/home' element={<Home/>}  /> 
      <Route path='/login' element={ <LogInForm/> }  /> */

/* <Banner/>
 <div className="App"> 
    <Banner/>
  <Navigation />
    <Card/>
    
    <BrowserRouter>
    <Routes>
      <Route path='/home' > {Home}</Route>
    </Routes>
    </BrowserRouter> */