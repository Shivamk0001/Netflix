import React, { useState, useEffect, useRef } from 'react'
import './TitleCards.css'
import cards_data from "../../assets/cards/cards_data";
import { Link } from 'react-router-dom';



const TitleCards = ({title,category}) => {
  const [apiData, setApiData]=useState([]);

const cardsRef = useRef();

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkODkyZDBmZGU4NDJjNWQyOGY4MDU3ZTU4NTVjMThiZSIsIm5iZiI6MTc1NjA1MTI5NC42ODQsInN1YiI6IjY4YWIzNzVlY2JmNzM4YTZhOTFlNGYzNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DL0H80TJWQZE9lu6X5geNPG4QdqEb6YGFjFt96LFpO0'
  }
};





useEffect(() => {

fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));



  cardsRef.current.addEventListener("wheel", (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY;
  }); 
}, []);



  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref ={cardsRef}>
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+ card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
        </Link>
         })}
         </div>
    </div> 
       )
}

export default TitleCards
