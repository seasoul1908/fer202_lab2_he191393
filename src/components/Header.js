import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaTicketAlt, FaFilm } from 'react-icons/fa';

function Header({ totalTickets = 0 }) {
    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand href="#home" className="text-decoration-none">
                    <FaFilm className="me-2" />
                    HE191393 CINEMA
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home" className="text-decoration-none">
                            Home
                        </Nav.Link>
                        <Nav.Link href="#movies" className="text-decoration-none">
                            Movies
                        </Nav.Link>
                        <Nav.Link href="#nowshowing" className="text-decoration-none">
                            Now Showing
                        </Nav.Link>
                    </Nav>
                    <Nav>
                        <Nav.Link href="#mytickets" className="text-decoration-none">
                            My Tickets:{' '}
                            <Badge bg="warning" text="dark">
                                {totalTickets}
                            </Badge>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;
