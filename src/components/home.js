import '../styles/home.css'
import { useNavigate } from 'react-router-dom'
//import Button from './button'
//import Button from './button'
//import LogInForm from './login'



function Home(){
     const nav = useNavigate()


     const navigate= ()=>{
        nav('/')
        //nav('./login')
        
     }

     //const nav_platform_loginpg = () =>{

     //}


     return(

        /*<div>
            <button className='about_pg' onClick={navigate} >Platform</button>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Asperiores illo eveniet dolores inventore quis
            </p>
     
        </div>*/

         <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            
            {/*<h1 className="hero-title">
              Welcome to YoungHeros! 
              <span className="title-emoji">🎈</span>
            </h1> 
            <button className='about_pg' onClick={navigate} >Platform</button>*/}
            
           
            <div className="hero-buttons">
              <a href="/platform" className="btn btn-primary btn-large" onClick={navigate}>
                <span className="btn-icon">🚀</span>
                Home 
              </a>
              <a href="/login" className="btn btn-secondary btn-large" onClick={navigate}>
                <span className="btn-icon">👋</span>
                Login
              </a>
            </div>
          </div>
          
        </div>


      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">What Makes Young Heroes Special? ✨</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3 className="feature-title">Fun Games</h3>
              <p className="feature-description">
                Play exciting games that help you learn math, reading, and problem-solving!
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3 className="feature-title">Creative Arts</h3>
              <p className="feature-description">
                Draw, paint, and create amazing artwork with our digital art tools!
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">Story Time</h3>
              <p className="feature-description">
                Listen to magical stories and even create your own adventures!
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧩</div>
              <h3 className="feature-title">Brain Puzzles</h3>
              <p className="feature-description">
                Solve fun puzzles and brain teasers that make you smarter!
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3 className="feature-title">Make Friends</h3>
              <p className="feature-description">
                Meet other kids from around the world in our safe environment!
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">Earn Rewards</h3>
              <p className="feature-description">
                Collect badges, stickers, and trophies as you learn and play!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Start Your Adventure? 🌟</h2>
          <p className="cta-subtitle">
            Join millions of kids who are already having fun while learning!
          </p>
          <div className="cta-buttons">
            <button to="/platform" className="btn btn-primary btn-xl">
              <span className="btn-icon">🎯</span>
              Enter Play Zone
            </button>
            <button to="/login" className="btn btn-outline btn-xl">
              <span className="btn-icon">📝</span>
              Create Account
            </button>
          </div>
        </div>
      </section>
    </div>
     ) 


}


export default Home

/**
 * 
 * {/*animations begin here
          <div className="hero-image">
            <div className="floating-elements">
              <div className="floating-item item-1">🎮</div>
              <div className="floating-item item-2">📚</div>
              <div className="floating-item item-3">🎨</div>
              <div className="floating-item item-4">🧩</div>
              <div className="floating-item item-5">⭐</div>
              <div className="floating-item item-6">🎵</div>
            </div>
          </div>
 * 
 */