import React from 'react';
import { Play, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const movies = [
  {
    id: 1,
    title: "Dune: Part Two",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    genre: "Sci-Fi / Adventure",
    rating: "4.8",
    duration: "2h 46m"
  },
  {
    id: 2,
    title: "Joker: Folie à Deux",
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    genre: "Crime / Drama",
    rating: "4.5",
    duration: "2h 18m"
  },
  {
    id: 3,
    title: "Gladiator 2",
    image: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    genre: "Action / History",
    rating: "4.7",
    duration: "2h 30m"
  },
  {
    id: 4,
    title: "Deadpool & Wolverine",
    image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    genre: "Action / Comedy",
    rating: "4.9",
    duration: "2h 07m"
  }
];

const MovieList = ({ onBookMovie }) => {
  return (
    <section className="py-20 bg-background" id="now-showing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Now Showing</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </div>
          <button className="text-sm font-medium text-textSecondary hover:text-white transition">
            View All Movies
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {movies.map((movie, index) => (
            <motion.div 
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-xl overflow-hidden aspect-[2/3] mb-4">
                <img 
                  src={movie.image} 
                  alt={movie.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay hover effect */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-4">
                  <button className="bg-primary hover:bg-red-700 text-white rounded-full p-4 transition-transform hover:scale-110">
                    <Play className="h-6 w-6 ml-1" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookMovie(movie);
                    }}
                    className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-2 rounded-full font-medium hover:bg-white hover:text-black transition-colors"
                  >
                    Book Tickets
                  </button>
                </div>
                
                {/* Rating badge */}
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md border border-white/10 px-2 py-1 rounded-md flex items-center space-x-1">
                  <Star className="h-3 w-3 text-secondary fill-secondary" />
                  <span className="text-xs font-bold text-white">{movie.rating}</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                {movie.title}
              </h3>
              <div className="flex items-center text-sm text-textSecondary space-x-3">
                <span>{movie.genre}</span>
                <span>•</span>
                <span>{movie.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieList;
