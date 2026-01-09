import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer-custom py-4 mt-5">
            <Container>
                <Row>
                    <Col md={4} className="mb-3">
                        <h5>ClothShop</h5>
                        <p>Your one-stop shop for the latest fashion trends. High quality materials and sustainable production.</p>
                    </Col>
                    <Col md={4} className="mb-3">
                        <h5>Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
                            <li><Link to="/shop" className="text-light text-decoration-none">Shop</Link></li>
                            <li><Link to="/about" className="text-light text-decoration-none">About</Link></li>
                            <li><Link to="/cart" className="text-light text-decoration-none">Cart</Link></li>
                            <li><Link to="/contact" className="text-light text-decoration-none">Contact Us</Link></li>
                        </ul>
                    </Col>
                    <Col md={4} className="mb-3">
                        <h5>Support</h5>
                        <p>
                            Email: support@clothshop.com<br />
                            Phone: +1 234 567 890<br />
                            <Link to="/contact" className="text-primary-color text-decoration-none fw-bold">Send a Message</Link>
                        </p>
                    </Col>
                </Row>
                <hr className="bg-light" />
                <div className="text-center">
                    &copy; {new Date().getFullYear()} ClothShop. All rights reserved.
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
