import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieList from './components/MovieList';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleBookMovie = (movie) => {
    setSelectedMovie(movie);
    setIsBookingModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsBookingModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300); // Give time for exit animation
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <MovieList onBookMovie={handleBookMovie} />
      </main>
      <Footer />
      
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={handleCloseModal} 
        selectedMovie={selectedMovie} 
      />
    </div>
  );
}

export default App;
