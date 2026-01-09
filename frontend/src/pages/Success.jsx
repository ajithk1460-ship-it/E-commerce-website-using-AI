import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import './css/Success.css';

const Success = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const orderId = query.get('orderId');

    return (
        <AnimatedPage>
            <Container className="success-container text-center mt-5">
                <div className="success-icon mb-4">✔</div>
                <h1 className="display-4 fw-bold text-white mb-3">Order Confirmed!</h1>
                <p className="lead text-muted mb-4">
                    Thank you for your purchase. Your order ID is <span className="text-primary-color fw-bold">#{orderId}</span>.
                </p>
                <div className="d-flex justify-content-center gap-3">
                    <Link to="/profile">
                        <Button variant="primary" className="hero-btn px-4 py-2">View Order History</Button>
                    </Link>
                    <Link to="/shop">
                        <Button variant="outline-light" className="px-4 py-2">Continue Shopping</Button>
                    </Link>
                </div>
            </Container>
        </AnimatedPage>
    );
};

export default Success;
