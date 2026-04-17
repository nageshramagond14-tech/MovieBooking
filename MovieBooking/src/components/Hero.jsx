import React from 'react';
import { motion } from 'framer-motion';
import { Play, Ticket } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative pt-20 pb-32 flex content-center items-center justify-center min-h-screen">
      {/* Background Image Setup */}
      <div 
        className="absolute top-0 w-full h-full bg-center bg-cover"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1925&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm bg-gradient-to-t from-background via-black/50 to-transparent"></div>
      </div>

      <div className="container relative mx-auto px-4">
        <div className="items-center flex flex-wrap">
          <div className="w-full lg:w-6/12 px-4 ml-auto mr-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 mb-6 rounded-full bg-primary/20 border border-primary/50 text-primary text-sm font-semibold tracking-wider">
                PREMIERING NOW
              </div>
              <h1 className="text-white font-bold text-5xl md:text-7xl leading-tight mb-6">
                Interstellar <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200">Odyssey</span>
              </h1>
              <p className="mt-4 text-lg text-gray-300 md:px-10 mb-10">
                Experience the breathtaking journey through space and time. A visual masterpiece that pushes the boundaries of human imagination.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="flex items-center justify-center space-x-2 bg-primary hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/30">
                  <Ticket className="w-5 h-5" />
                  <span>Book Tickets</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-full backdrop-blur-sm border border-white/20 transition-transform hover:scale-105 active:scale-95">
                  <Play className="w-5 h-5" />
                  <span>Watch Trailer</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
