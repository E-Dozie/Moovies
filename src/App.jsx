import { useState, useEffect } from 'react';
import Search from './components/Search';
import Spinner from './components/Spinner';
import { Card } from './components/Card';
import { useDebounce } from 'react-use';
import { updateSearchCount } from './appwrite.js';
import Modal from './components/Modal';
import MovieInfo from './components/MovieInfo';
import { motion } from 'framer-motion';
import Trending from './components/Trending';

// api shinanegan begins
const BASE_API_URL = 'https://api.themoviedb.org/3/discover/movie'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const SEARCH_API_URL = 'https://api.themoviedb.org/3/search/movie'
// ends

// appwrite



const API_OPTIONS = {
  method:'GET',
  headers: {
    accept:'application/json',
    Authorization:`Bearer ${API_KEY}`
  }
}

function App() {



  const [movieList, setmovieList] = useState([])
  const [isLoading, setisLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [errorMessage, seterrorMessage] = useState('')
  const [genres, setGenres] = useState({});
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 1000, [searchTerm])

  const fetchMovies = async(query='') => {


    setisLoading(true)
    seterrorMessage('')
    try{
      const endpoint = query
      ? `${SEARCH_API_URL}?query=${encodeURIComponent(query)}`
      : `${BASE_API_URL}?sort_by=popularity.desc`
      const response = await fetch(endpoint, API_OPTIONS)

      if(!response.ok){
        throw new Error('Failed to fetch movies')
      }

      const data = await response.json()

      if (data.response === 'False'){
        seterrorMessage(data.Error || 'Failed to fetch movies')
        setmovieList([])
        return
      }

      setmovieList(data.results || [])
      
      if(query && data.results.length > 0) {
        // Update search count in Appwrite
        const movie = data.results[0]; // Assuming you want to update with the first movie in the results
        await updateSearchCount(query, movie);
      }

    } catch(error){
      console.error(`Error fetching movies: ${error}`);
      seterrorMessage('Error fetching movies... Please try again');
    } finally{
      setisLoading(false);
    }
  }

  const fetchGenres = async() => {
    try {
      const genresEndpoint = 'https://api.themoviedb.org/3/genre/movie/list';
      const response = await fetch(genresEndpoint, API_OPTIONS);

      if(!response.ok){
        throw new Error('Failed to fetch genres')
      }

      const data = await response.json();
      const genreMap = {};
      data.genres.forEach(genre => {
        genreMap[genre.id] = genre.name;
      });
      setGenres(genreMap);
    } catch(error) {
      console.error(`Error fetching movies: ${error}`)
      seterrorMessage('Error fetching movies... Please try again')
    } finally{
      setisLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
    fetchGenres();
  }, [debouncedSearchTerm])

  const openModal = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedMovie(null);
    setIsModalOpen(false);
  };






  return (
    <main className='bg-gradient-to-br from-purple-950 via-gray-950 to-blue-950'>
      <div className="pattern" />
      <div className="wrapper rounded-4xl">
        <header>
          <img src="./hero-img.png" alt="" />
          <h1>Find <span className='bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] bg-clip-text text-transparent'>Movies</span> You'll Enjoy Without the Hassle</h1>
          <Search
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm} 
          />
        </header>
        
        <Trending />

        <section className='all-movies'>
          <h2 className='mt-5'>All Movies</h2>
          {isLoading? (
            <Spinner />) 
            : errorMessage? (<p className='text-red-500'>{errorMessage}</p>) 
            : (<motion.ul
              variants={{ 
                hidden: { opacity: 0 },
                show: { 
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  }
                 }
              }}
              initial="hidden"
              animate="show"
            >
              {movieList.map((movie) => (
                <motion.li
                  key={movie.id}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 40 }}
                  exit={{ opacity: 0, y: 40 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card movie={movie} genres={genres} onClick={() => openModal(movie)} />
                </motion.li>
              ))}
           </motion.ul>
           )}
        </section>

        <Modal isOpen={isModalOpen} onClose={closeModal}>
          {selectedMovie && <MovieInfo movie={selectedMovie} />}
        </Modal>
      </div>
    </main>
  )
}

export default App
