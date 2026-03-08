import { useEffect, useState } from "react";
import { getTrendingMovies } from "../appwrite";
import Spinner from "./Spinner";
import { motion } from "framer-motion";

const Trending = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const trendingMovies = await getTrendingMovies();
        setMovies(trendingMovies);
      } catch (error) {
        console.error("Failed to fetch trending movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return (
    <section className="trending">
      <h2 className="text-xl font-bold mb-20">Trending Searches</h2>
      {loading ? (
        <Spinner />
      ) : (
        <motion.ul
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {movies?.length > 0 && movies.map((movie) => (
            <motion.li
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              key={movie.$id}
              className="text-center"
            >
              <img
                src={movie.poster_url}
                alt={movie.searchTerm}
                className="w-full h-auto rounded-lg"
              />
              <p className="mt-2">{movie.searchTerm}</p>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </section>
  );
};

export default Trending;