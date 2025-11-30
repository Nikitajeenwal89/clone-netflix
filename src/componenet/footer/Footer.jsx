import React from 'react'
import youtube from '../../assets/youtube.png'
import twitter from '../../assets/twiter.png'
import insta from '../../assets/insta.png'
import   facebook  from '../../assets/facebook.png'

import './Footer.css'
const Footer = () => {
  return (
    <div className='Footer'>
      <div className='footer-icon'>
        <img src={youtube} alt="" className='utube' />
        <img src={twitter} alt="" className='twiter' />
        <img src={insta} alt="" className='insta' />
        <img src={facebook} alt="" className='facebook'/>
      </div>
      
        <div className='footer_list'>
        
        <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        </ul>
        <ul>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Term of use</li>
        <li>Privacy</li>
       </ul>
        <ul>
        <li>Legal Notice</li>
        <li>Cookie Preferencess</li>
        <li>Corporate Information</li>
        <li>Contact US</li>
      </ul>
      </div>
      <p className='Copyright-Text'>@  1997-2025 Netflix,Inc.</p>
    </div>
    
  )
}

export default Footer