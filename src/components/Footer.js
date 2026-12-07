import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
    return (
        <footer className="bg-dark text-white py-4 mt-5">
            <Container>
                <Row className="text-start">
                    <Col md={6} className="mb-3 mb-md-0">
                        <h5>CINEMA TICKET - HE191393</h5>
                        <p className="mb-1">Student Name: Nguyễn Đức Hiệp</p>
                        <p className="mb-1">StudentID: HE191393</p>
                        <p className="mb-0">Class Name: FER202_B5</p>
                    </Col>
                    <Col md={6}>
                        <h5>Contact Information</h5>
                        <p className="mb-1">Email Address: example@gmail.com</p>
                        <p className="mb-0">
                            &copy; {new Date().getFullYear()} CINEMA TICKET - HE191393. All rights reserved.
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;
