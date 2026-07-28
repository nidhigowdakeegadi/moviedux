import React,{ useState} from 'react';

import '../styles.css';
import MovieCard from './MovieCard';


export default function MoviesGrid({movies=[],watchlist=[],toggleWatchlist}){
   
   const [searchTerm,setSearchTerm] =useState("")
   const [genre,setGenre]=useState("All Genres")
   const[rating,setRating]=useState("All")
    
    const handeleSearchChange =(e) => {
        setSearchTerm(e.target.value)
    };
     const handeleGenreChange =(e) => {
        setGenre(e.target.value)
    };
     const handeleRatingChange =(e) => {
        setRating(e.target.value)
    };
    const matchesGenre= (movie,genre)=>{
        return genre === "All Genres" || movie.genre.toLowerCase() === genre.toLowerCase();
    
    }
    const matchesSearchTerm=(movie, searchTerm)=>{
        return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    }
    const matchesRating=(movie,rating)=>{
        switch(rating){
            case 'All':
                return true;
            case 'good':
                return movie.rating >=8;
            case 'Ok':
                return movie.rating >=5 && movie.rating <8;
            case 'Bad':
                return movie.rating <5;
                default:
                    return true;
        }
    }

    const filteredMovies =movies.filter((movie) => 
       
       matchesGenre(movie,genre) && matchesRating(movie,rating)&& matchesSearchTerm(movie,searchTerm)
);
    return(
        <div>
            <input
            type='text'
            className='search-input'
            placeholder='search movies'
            value={searchTerm}
            onChange={handeleSearchChange} />

            <div className='filter-bar'> 
                  <div className='filter-slot'>
                    <label> rating </label>
                    <select className="filter-dropdown" value={rating} onChange={handeleRatingChange}>
                    <option>All</option>
                     <option>good</option>
                      <option>Ok</option>
                       <option>Bad</option>
                       
                </select>
            </div>
            <div className='filter-slot'> 
                <label> genre </label>
                <select className="filter-dropdown" value={genre} onChange={handeleGenreChange}>
                    <option>All Genres</option>
                     <option>Action</option>
                      <option>Drama</option>
                       <option>Fantasy</option>
                        <option>Horror</option>
                </select>
            </div>
            </div>

            <div className='movies-grid'>
            {
                filteredMovies.map((movie) =>(
                   
               <MovieCard
  movie={movie}
  key={movie.id}
  toggleWatchlist={toggleWatchlist}
  isWatchlisted={watchlist.includes(movie.id)}
/>
    ))}
            
        </div>
        </div>
        
    );
}