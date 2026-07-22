import React,{ useState,useEffect} from 'react';

import '../styles.css';
export default function MoviesGrid(){
    const [movies,setmovies]= useState([]);
   
    useEffect(() => {
         const m=["a","b" , "c"]
         setmovies(m);
    },[]);
    return(
        <div className='movies-grid'>
            { 
                movies.map(movie =>(
                    <div key={movie.id} className='movie-card'>
                        <img src={'images/ ${movie.image}'} alt={movie.title}/>
                        <div className='movie-card-info'>
                            <h3 className='movie-card-title'>{movie.title}</h3>
                            <p className='miovie-card-genre'>{movie.genre}</p>
                            <p className='movie-card-rating'>{movie.rating}</p>
                            </div>
                            </div>
                ))
            }
        </div>
    )
}