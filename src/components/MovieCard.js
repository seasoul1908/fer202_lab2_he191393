import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import movieImg from '../lab2_datas/movies.png';

function MovieCard({ name, status, price, availableTickets, onBuyTicket }) {
    const isSoldOut = availableTickets <= 0;

    return (
        <Card className="h-100">
            <Card.Img variant="top" src={movieImg} alt={name} />
            <Card.Body className="d-flex flex-column">
                <Card.Title>{name}</Card.Title>
                <div className="mb-2">
                    <Badge bg={isSoldOut ? 'secondary' : 'success'}>
                        {status}
                    </Badge>
                </div>
                <Card.Text className="fw-bold">
                    {price.toLocaleString()} VND
                </Card.Text>
                <Button
                    variant="primary"
                    className="mt-auto"
                    onClick={onBuyTicket}
                    disabled={isSoldOut}
                >
                    BUY TICKET
                </Button>
            </Card.Body>
        </Card>
    );
}

export default MovieCard;
