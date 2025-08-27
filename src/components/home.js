import '../styles/home.css'
import { useNavigate } from 'react-router-dom'



function Home(){
     const nav = useNavigate()

     const navigate= ()=>{
        nav('App')
     }


     return(
        <div>
            <button className='about_pg' onClick={navigate} >Platform</button>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Asperiores illo eveniet dolores inventore quis
            </p>
     
        </div>
     ) 


}


export default Home