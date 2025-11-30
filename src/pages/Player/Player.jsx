import React, { useEffect, useState } from 'react'
import back from '../../assets/back.png'
import { useNavigate, useParams } from 'react-router-dom'
 
import './Player.css'
 const Player = () => {

  const {id} = useParams();
  const navigate = useNavigate();
  const[apiData,setApiData] =useState({
    name:'',
    key:'',
    published_at:'',
    type:''
  })
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OTlmZTQ0YzNjMWE5YzU2MWNjODhmZWIxMGVkYWE5MiIsIm5iZiI6MTc1ODE3ODc2MS4wMjQ5OTk5LCJzdWIiOiI2OGNiYWRjOTYzNTg4ZTIxMjc0ZGI3NzciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.xf9cwm_DJjUPz82i3dc4jun6CzfftzL2NiXS8uOdZT8'
  }
};

useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())

  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));

},[])
  return (
    <div className='player'>
      <img src={back} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe width='80%' height='100%' 
      src={`https://www.youtube.com/embed/${apiData.key}`}
       title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className='player-info'>
        <p> {apiData .published_at.slice(0,10)}</p>
        <p> {apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}
export default Player