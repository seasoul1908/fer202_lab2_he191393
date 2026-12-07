import React from 'react';
import { Container, Table } from 'react-bootstrap';

function MyTickets({ tickets = [] }) {
    return (
        <Container id="mytickets" className="my-4">
            <h2 className="text-start mb-4">My Tickets</h2>
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>Movie Name</th>
                        <th>Number of Tickets Purchased</th>
                        <th>Ticket Price</th>
                        <th>Total Price</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="text-center">
                                No tickets purchased yet.
                            </td>
                        </tr>
                    ) : (
                        tickets.map((ticket) => (
                            <tr key={ticket.id}>
                                <td>{ticket.name}</td>
                                <td>{ticket.quantity}</td>
                                <td>{ticket.price.toLocaleString()} VND</td>
                                <td>
                                    {(ticket.price * ticket.quantity).toLocaleString()} VND
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>
        </Container>
    );
}

export default MyTickets;