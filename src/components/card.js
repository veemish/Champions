import  '../styles/card.css'
import img1 from '../assets/card_img1.jpg'



function Card(){
    const card = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Asperiores illo eveniet dolores inventore quis ipsa ea fugiat in esse rem! Eligendi consectetur exercitationem labore ipsum aut nobis. Sint, iure dolorem. "

    return(
            <div className='section1'>
                <p className='pg_section'> {card} </p>
                <img src={img1} alt='children' className='img_card1'/>
            </div>
           
    )

}

export default Card


//blackChildren_annie-spratt-cNrCQNNfhqY-unsplash shout to her//
//BlackChildren_annie-spratt-QdK6aujOLYs-unsplash//