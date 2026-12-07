import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import initialMovies from '../lab2_datas/movies';
import MovieCard from './MovieCard';

const MOVIES_STORAGE_KEY = 'movies';

function MovieList({ onBuyTicket }) {
    const [movies, setMovies] = useState(() => {
        const saved = localStorage.getItem(MOVIES_STORAGE_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
        return initialMovies.map((movie) => ({
            ...movie,
            status: movie.availableTickets <= 0 ? 'Sold Out' : movie.status,
        }));
    });

    useEffect(() => {
        localStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(movies));
    }, [movies]);

    const handleBuyMovie = (movieId) => {
        const targetMovie = movies.find((m) => m.id === movieId);
        if (!targetMovie || targetMovie.availableTickets <= 0) {
            return;
        }

        setMovies((prevMovies) =>
            prevMovies.map((movie) => {
                if (movie.id !== movieId) return movie;
                const nextAvailable = movie.availableTickets - 1;
                return {
                    ...movie,
                    availableTickets: nextAvailable,
                    soldTickets: movie.soldTickets + 1,
                    status: nextAvailable <= 0 ? 'Sold Out' : movie.status,
                };
            })
        );

        onBuyTicket(targetMovie);
    };

    return (
        <Container id="movies" className="my-4">
            <h2 className="text-center mb-4">Movies</h2>
            <Row>
                {movies.map((movie) => (
                    <Col xs={12} sm={6} md={4} className="mb-4" key={movie.id}>
                        <MovieCard
                            name={movie.name}
                            status={movie.status}
                            price={movie.price}
                            availableTickets={movie.availableTickets}
                            onBuyTicket={() => handleBuyMovie(movie.id)}
                        />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default MovieList;
