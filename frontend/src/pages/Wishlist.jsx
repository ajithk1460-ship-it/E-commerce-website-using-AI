import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import AnimatedPage from '../components/AnimatedPage';
import './css/Wishlist.css';

const Wishlist = () => {
    const { wishlist, removeFromWishlist } = useCart();

    return (
        <AnimatedPage>
            <Container className="mt-5 wishlist-container">
                <h1 className="mb-5 text-white display-4 fw-bold">My <span className="text-primary-color">Wishlist</span></h1>
                {wishlist.length === 0 ? (
                    <div className="text-center py-5 bg-dark border border-secondary rounded">
                        <p className="lead text-muted">Your wishlist is empty.</p>
                        <Link to="/shop">
                            <Button className="hero-btn mt-3">Go to Shop</Button>
                        </Link>
                    </div>
                ) : (
                    <Row>
                        {wishlist.map(item => (
                            <Col key={item.id} sm={12} md={6} lg={4} className="mb-4">
                                <Card className="product-card">
                                    <Button className="wish-btn active" onClick={() => removeFromWishlist(item.id)}>✕</Button>
                                    {item.image && <Card.Img variant="top" src={item.image} loading="lazy" style={{ height: '300px', objectFit: 'cover' }} />}
                                    <Card.Body>
                                        <Card.Title>{item.name}</Card.Title>
                                        <Card.Text className="card-text">${item.price}</Card.Text>
                                        <div className="d-flex gap-2">
                                            <Link to={`/products/${item.id}`} className="flex-grow-1">
                                                <Button className="btn-view w-100">View</Button>
                                            </Link>
                                            <Button variant="outline-danger" onClick={() => removeFromWishlist(item.id)}>Remove</Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </Container>
        </AnimatedPage>
    );
};

export default Wishlist;
