
import React,{useEffect, useRef, useState} from 'react'

import Data from '../../assets/cards/Card_data'
import './TitleCard.css'
import { Link } from 'react-router-dom'
const TitleCard = ({title,category}) => {
  const[apiData,setApiData] = useState([])
  const cardsRef = useRef();
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OTlmZTQ0YzNjMWE5YzU2MWNjODhmZWIxMGVkYWE5MiIsIm5iZiI6MTc1ODE3ODc2MS4wMjQ5OTk5LCJzdWIiOiI2OGNiYWRjOTYzNTg4ZTIxMjc0ZGI3NzciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.xf9cwm_DJjUPz82i3dc4jun6CzfftzL2NiXS8uOdZT8'
  }
};


  const handleWheel = (event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }
    useEffect(()=>{
      fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))

  .catch(err => console.error(err));
      cardsRef.current.addEventListener('wheel', handleWheel);
    },[])
  
  
  return (

    <div className='Title-Card'>
      <h2>{title?title:"popular on Netflix"}</h2>
      <div className=' card_list' ref={cardsRef}>
        {apiData.map((cards,index)=>{
          return <Link  to={`/player/${cards.id}`}className='card' key={index}>

            <img src={`https://image.tmdb.org/t/p/w500`+cards.backdrop_path}alt="" />
            <p>{cards.original_title}</p>
          </Link>
        })}
      </div>
    </div> 
  
  )
}

export default TitleCard