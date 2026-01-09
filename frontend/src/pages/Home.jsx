import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import api from '../api';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../CartContext';
import AnimatedPage from '../components/AnimatedPage';
import './css/Home.css';

const Home = () => {
    const [products, setProducts] = useState([]);
    const { addToWishlist } = useCart();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/shop/products/');
            setProducts(res.data.slice(0, 6)); // Show only 6 latest
        } catch (error) {
            console.error("Error fetching products", error);
        }
    };

    return (
        <AnimatedPage>
            <Container className="mt-4">
                <div className="hero-section">
                    <div className="hero-overlay"></div>
                    <div className="hero-content text-white">
                        <h1 className="display-2 mb-3">ELITE STREETWEAR</h1>
                        <p className="lead mb-4">Discover the latest in premium streetwear. Bold designs for the modern individual.</p>
                        <Link to="/shop">
                            <Button variant="primary" className="hero-btn" size="lg">Explore Shop</Button>
                        </Link>
                    </div>
                </div>

                <div className="text-center mb-5">
                    <h2 className="text-white display-5">New Arrivals</h2>
                    <p className="text-muted">Handpicked selection of our latest drops.</p>
                </div>

                <Row>
                    {products.map(product => (
                        <Col key={product.id} sm={12} md={6} lg={4} className="mb-4">
                            <Card className="product-card">
                                <Button className="wish-btn" onClick={() => addToWishlist(product.id)}>❤</Button>
                                {product.image && <Card.Img variant="top" src={product.image} loading="lazy" />}
                                <Card.Body>
                                    <Card.Title>{product.name}</Card.Title>
                                    <Card.Text className="card-text">${product.price}</Card.Text>
                                    <Link to={`/products/${product.id}`}>
                                        <Button className="btn-view">View Details</Button>
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <div className="text-center mt-5 mb-5">
                    <Link to="/shop">
                        <Button variant="outline-primary" size="lg" className="px-5">View Full Collection</Button>
                    </Link>
                </div>
            </Container>
        </AnimatedPage>
    );
};

export default Home;
