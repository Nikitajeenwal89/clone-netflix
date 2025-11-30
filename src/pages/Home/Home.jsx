import React from 'react'
 import './Home.css'
 import Navbar from '../../componenet/navbar/Navbar'
 import havoc from '../../assets/havoc2.avif'
 import title from '../../assets/title.jpeg'
 import play from '../../assets/play.png'
 import info from '../../assets/info.png'
import TitleCard from '../../componenet/title-card/TitleCard'
import Footer from '../../componenet/footer/Footer'
  
 
 const Home = () => {
  return (
    <div className='Home'>
  
      <Navbar/>
      <div className='Hero'>
        <img src={havoc} alt=""className='banner'/>
        <div className='caption'>
          <img src={title} alt="" className='title'/>
          <p>When a drug deal spins out of control, a jaded detective must navigate a criminal<br/> underworld to save a politician's son and confront his past. </p>
          <div className='btn'>
            <button className='play'><img src={play}alt="" />play</button>
            <button className='info'><img src={info}alt="" />more info</button>
          </div>
          <TitleCard />
        </div>
      </div>
      <div className='more_card'>
        <TitleCard  title={"Blockbuster Movie"}category={"top_rated"}/>
        <TitleCard title={"Only on Netflix"} category={"popular"}/>
        <TitleCard  title={"Upcoming"}category={"upcoming"}/>

        <TitleCard  title={"Topics for you"} category={"now_playing"}/>
         
         
      </div>
      <Footer />
    </div>
  )
}
export default Home
