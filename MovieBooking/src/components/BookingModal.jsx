import React, { useState } from 'react';
import { X, Calendar, Clock, CreditCard, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const dates = ['Today', 'Tomorrow', 'Apr 19', 'Apr 20', 'Apr 21'];
const times = ['10:30 AM', '01:15 PM', '04:45 PM', '08:00 PM', '11:15 PM'];
const payments = [
  { id: 'cc', name: 'Credit/Debit Card' },
  { id: 'upi', name: 'UPI' },
  { id: 'paypal', name: 'PayPal' }
];

// Generate fake seating layout (5 rows of 8 seats)
const ROWS = ['A', 'B', 'C', 'D', 'E'];
const COLS = 8;
const INITIAL_BOOKED_SEATS = ['C4', 'C5', 'E1', 'E2', 'D8']; // Some randomly taken seats

const BookingModal = ({ isOpen, onClose, selectedMovie }) => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState(times[3]);
  const [payment, setPayment] = useState(payments[0].id);
  const [selectedSeats, setSelectedSeats] = useState([]);

  if (!isOpen || !selectedMovie) return null;

  const tickets = selectedSeats.length; // Tickets are based on seat selection

  const toggleSeat = (seatId) => {
    if (INITIAL_BOOKED_SEATS.includes(seatId)) return; // Can't book already taken seats
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      // Max 8 tickets per booking
      if (selectedSeats.length < 8) {
        setSelectedSeats([...selectedSeats, seatId]);
      } else {
        alert("Wait a minute! You can only book a maximum of 8 tickets at once.");
      }
    }
  };

  const handleNext = () => {
    if (step === 2 && selectedSeats.length === 0) {
      alert("Please select at least one seat to continue.");
      return;
    }
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleComplete = () => {
    alert(`Successfully booked seats ${selectedSeats.join(', ')} for ${selectedMovie.title}!`);
    setTimeout(() => {
      setStep(1);
      setSelectedSeats([]);
      onClose();
    }, 500);
  };

  const ticketPrice = 15; // Setup universal price for mockup
  const totalPrice = tickets * ticketPrice;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        ></motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-surface border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Left panel - Movie Info */}
          <div className="md:w-4/12 relative hidden md:block">
            <img 
              src={selectedMovie.image} 
              alt={selectedMovie.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full p-6">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedMovie.title}</h3>
              <p className="text-textSecondary text-sm mb-4">{selectedMovie.genre}</p>
              
              <div className="space-y-2 text-sm text-white bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="flex justify-between">
                  <span className="text-textSecondary">Tickets</span>
                  <span className="font-medium">{tickets}x</span>
                </div>
                {date && time && (
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Showtime</span>
                    <span className="font-medium">{date}, {time}</span>
                  </div>
                )}
                {selectedSeats.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Seats</span>
                    <span className="font-medium text-right max-w-[120px] truncate">{selectedSeats.join(', ')}</span>
                  </div>
                )}
                <div className="border-t border-white/10 pt-2 mt-2 flex justify-between">
                  <span className="text-textSecondary">Total</span>
                  <span className="font-bold text-secondary">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel - Booking Flow */}
          <div className="md:w-8/12 p-6 flex flex-col h-full bg-surface overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">
                {step === 1 ? 'Select Date & Time' : step === 2 ? 'Select Your Seats' : 'Payment Method'}
              </h2>
              <button 
                onClick={onClose}
                className="text-textSecondary hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow">
              {/* Step 1: Date & Time */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center space-x-2 text-sm font-medium text-textSecondary mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>Date</span>
                    </label>
                    <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
                      {dates.map((d) => (
                        <button
                          key={d}
                          onClick={() => setDate(d)}
                          className={`flex-shrink-0 px-4 py-3 rounded-xl border transition-all ${
                            date === d 
                              ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                              : 'bg-background border-white/10 text-textSecondary hover:border-white/30'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center space-x-2 text-sm font-medium text-textSecondary mb-3">
                      <Clock className="w-4 h-4" />
                      <span>Time</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {times.map((t) => (
                        <button
                          key={t}
                          onClick={() => setTime(t)}
                          className={`py-2 rounded-lg border text-sm font-medium transition-all ${
                            time === t 
                              ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                              : 'bg-background border-white/10 text-textSecondary hover:border-white/30'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Seat Selection */}
              {step === 2 && (
                <div className="flex flex-col items-center py-2 h-full justify-center">
                  {/* Screen shape */}
                  <div className="w-full max-w-sm mb-12 relative flex justify-center">
                    <div className="absolute -top-4 w-full h-8 bg-gradient-to-b from-primary/30 to-transparent blur-md"></div>
                    <div className="w-full h-2 bg-gradient-to-r from-background via-white/50 to-background rounded-full"></div>
                    <span className="absolute text-xs text-textSecondary -bottom-6 tracking-widest uppercase">Screen</span>
                  </div>

                  {/* Seat Grid */}
                  <div className="flex flex-col gap-3 overflow-x-auto pb-4 w-full items-center">
                    {ROWS.map(row => (
                      <div key={row} className="flex gap-3 items-center">
                        <span className="text-textSecondary text-xs w-4 font-mono">{row}</span>
                        <div className="flex gap-2 sm:gap-3">
                          {Array.from({ length: COLS }).map((_, i) => {
                            const seatId = `${row}${i + 1}`;
                            const isBooked = INITIAL_BOOKED_SEATS.includes(seatId);
                            const isSelected = selectedSeats.includes(seatId);
                            
                            // add a gap acting as an aisle in the middle
                            const isAisle = i === 3;
                            
                            return (
                              <React.Fragment key={seatId}>
                                <button
                                  onClick={() => toggleSeat(seatId)}
                                  disabled={isBooked}
                                  className={`
                                    w-7 h-7 sm:w-8 sm:h-8 rounded-t-lg rounded-b-sm text-[10px] font-bold transition-all
                                    ${isBooked ? 'bg-white/10 text-white/30 cursor-not-allowed' : 
                                      isSelected ? 'bg-primary text-white shadow-[0_0_10px_rgba(229,9,20,0.5)] transform scale-110' : 
                                      'bg-white/30 hover:bg-white/50 text-transparent hover:text-white'}
                                  `}
                                >
                                  {isSelected ? i+1 : ''}
                                </button>
                                {isAisle && <div className="w-4 sm:w-6"></div>}
                              </React.Fragment>
                            );
                          })}
                        </div>
                        <span className="text-textSecondary text-xs w-4 font-mono text-right">{row}</span>
                      </div>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="flex gap-6 mt-8 p-3 rounded-lg bg-black/20 border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-t-md bg-white/30"></div>
                      <span className="text-xs text-textSecondary">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-t-md bg-primary"></div>
                      <span className="text-xs text-textSecondary">Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-t-md bg-white/10 mt-1"></div>
                      <span className="text-xs text-textSecondary text-white/40">Booked</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <div className="space-y-4">
                  {payments.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPayment(p.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                        payment === p.id 
                          ? 'bg-primary/10 border-primary text-white shadow-lg shadow-primary/10' 
                          : 'bg-background border-white/10 text-textSecondary hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <CreditCard className={`w-5 h-5 ${payment === p.id ? 'text-primary' : ''}`} />
                        <span className="font-medium">{p.name}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        payment === p.id ? 'border-primary' : 'border-textSecondary'
                      }`}>
                        {payment === p.id && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                      </div>
                    </button>
                  ))}
                  
                  <div className="pt-6 border-t border-white/10 mt-6 flex flex-col sm:flex-row justify-between sm:items-center p-4 bg-background rounded-xl">
                    <div className="mb-2 sm:mb-0">
                      <span className="text-textSecondary block text-sm">Tickets: {tickets}</span>
                      <span className="text-textSecondary block text-sm">Seats: {selectedSeats.join(', ')}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-white font-medium mr-4">Total Amount</span>
                      <span className="text-2xl font-bold text-secondary">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between">
              {step > 1 ? (
                <button 
                  onClick={handleBack}
                  className="px-6 py-2 rounded-lg font-medium text-textSecondary hover:text-white transition-colors border border-transparent hover:border-white/10"
                >
                  Back
                </button>
              ) : <div></div>}
              
              <button 
                onClick={step < 3 ? handleNext : handleComplete}
                className="px-8 py-3 bg-primary hover:bg-red-700 text-white rounded-xl font-bold shadow-lg shadow-primary/30 transition-transform active:scale-95"
              >
                {step < 3 ? 'Continue' : `Pay $${totalPrice.toFixed(2)}`}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
