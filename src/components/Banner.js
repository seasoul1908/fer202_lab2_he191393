import React from 'react';
import { Carousel } from 'react-bootstrap';
import banner1 from '../lab2_datas/banner1.jpg';
import banner2 from '../lab2_datas/banner2.jpg';
import banner3 from '../lab2_datas/banner3.jpg';

function Banner() {
    return (
        <Carousel>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src={banner1}
                    alt="First slide"
                    style={{ maxHeight: '450px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                    <h3>DISCOVER YOUR MOVIE</h3>
                    <p>Enjoy the latest movies and exciting cinema experiences.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src={banner2}
                    alt="Second slide"
                    style={{ maxHeight: '450px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                    <h3>SPECIAL MOVIE TICKET</h3>
                    <p>Get special offers when booking your favourite movie tickets.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src={banner3}
                    alt="Third slide"
                    style={{ maxHeight: '450px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                    <h3>BOOK YOUR TICKET NOW</h3>
                    <p>Choose your favorite movie and book your tickets today.</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

export default Banner;
