
import { BrowserRouter, Routes, Route, } from "react-router-dom";
import '../styles/App.css'
import Banner from './banner'
import Card from './card'
import Home from './home'
import Navigation from './navigation'
import LogInForm from "./login";

function App() {
  return (

    <div className="App">
  
    <Banner/>
    <BrowserRouter>
    <Routes>
      <Route path='/'  element={<Navigation/>} />
      <Route path='/App'  element={<Navigation/>} />
      <Route path='/App/home' element={<Home/>}  /> 
    <Route path='/login' element={ <LogInForm/> }  />
    </Routes>
    </BrowserRouter>
    <Card/>



   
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