import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';

const TICKETS_STORAGE_KEY = 'purchasedTickets';

function App() {
  const [purchasedTickets, setPurchasedTickets] = useState(() => {
    const saved = localStorage.getItem(TICKETS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(purchasedTickets));
  }, [purchasedTickets]);

  const totalTickets = purchasedTickets.reduce(
    (sum, ticket) => sum + ticket.quantity,
    0
  );

  const handleAddTicket = (movie) => {
    setPurchasedTickets((prevTickets) => {
      const existing = prevTickets.find((t) => t.id === movie.id);
      if (existing) {
        return prevTickets.map((t) =>
          t.id === movie.id ? { ...t, quantity: t.quantity + 1 } : t
        );
      }
      return [
        ...prevTickets,
        {
          id: movie.id,
          name: movie.name,
          price: movie.price,
          quantity: 1,
        },
      ];
    });
  };

  return (
    <div className="App">
      <Header totalTickets={totalTickets} />
      <Banner />
      <MovieList onBuyTicket={handleAddTicket} />
      <MyTickets tickets={purchasedTickets} />
      <Footer />
    </div>
  );
}

export default App;
