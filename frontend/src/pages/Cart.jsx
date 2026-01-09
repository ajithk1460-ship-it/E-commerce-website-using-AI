import React, { useState } from 'react';
import { Container, Row, Col, Button, Image, Form, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import AnimatedPage from '../components/AnimatedPage';
import './css/Cart.css';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
    const navigate = useNavigate();
    const [address, setAddress] = useState({
        flat: '',
        area: '',
        city: '',
        pincode: ''
    });

    const handleCheckout = (e) => {
        e.preventDefault();
        if (cart.length === 0) return alert("Your cart is empty");

        // In a real app, you'd send this to the backend
        console.log("Order placed for:", address);
        const orderId = Math.floor(Math.random() * 100000);
        clearCart();
        navigate(`/success?orderId=${orderId}`);
    };

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <AnimatedPage>
            <Container className="cart-container mt-5">
                <h1 className="mb-5 text-white display-4 fw-bold">Shopping <span className="text-primary-color">Cart</span></h1>

                {cart.length === 0 ? (
                    <div className="text-center py-5 bg-dark border border-secondary rounded">
                        <p className="lead text-muted">Your cart is empty.</p>
                        <Link to="/shop">
                            <Button className="hero-btn mt-3">Start Shopping</Button>
                        </Link>
                    </div>
                ) : (
                    <Row>
                        <Col lg={8}>
                            {cart.map(item => (
                                <Card key={item.id} className="cart-item-card mb-3 bg-dark text-white border-secondary">
                                    <Card.Body>
                                        <Row className="align-items-center">
                                            <Col md={2}>
                                                {item.image && <Image src={item.image} fluid rounded />}
                                            </Col>
                                            <Col md={4}>
                                                <h5 className="mb-0">{item.name}</h5>
                                                <small className="text-muted">Unit Price: ${item.price}</small>
                                            </Col>
                                            <Col md={3}>
                                                <div className="d-flex align-items-center">
                                                    <Button variant="outline-secondary" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                                                    <span className="mx-3 fw-bold">{item.quantity}</span>
                                                    <Button variant="outline-secondary" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                                                </div>
                                            </Col>
                                            <Col md={2} className="text-end">
                                                <span className="fw-bold text-primary-color">${(item.price * item.quantity).toFixed(2)}</span>
                                            </Col>
                                            <Col md={1} className="text-end">
                                                <Button variant="link" className="text-danger p-0" onClick={() => removeFromCart(item.id)}>✕</Button>
                                            </Col>
                                        </Row>
                                    </Card.Body>
                                </Card>
                            ))}
                        </Col>

                        <Col lg={4}>
                            <Card className="summary-card bg-dark text-white border-secondary p-3 shadow">
                                <h3 className="mb-4">Order Summary</h3>
                                <hr className="bg-secondary" />

                                <Form onSubmit={handleCheckout}>
                                    <h5 className="mb-3 text-muted">Shipping Address</h5>
                                    <Form.Group className="mb-2">
                                        <Form.Control
                                            placeholder="Flat / House No."
                                            className="bg-black text-white border-secondary"
                                            value={address.flat}
                                            onChange={(e) => setAddress({ ...address, flat: e.target.value })}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-2">
                                        <Form.Control
                                            placeholder="Area / Street"
                                            className="bg-black text-white border-secondary"
                                            value={address.area}
                                            onChange={(e) => setAddress({ ...address, area: e.target.value })}
                                            required
                                        />
                                    </Form.Group>
                                    <Row className="mb-3">
                                        <Col>
                                            <Form.Control
                                                placeholder="City"
                                                className="bg-black text-white border-secondary"
                                                value={address.city}
                                                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                                required
                                            />
                                        </Col>
                                        <Col>
                                            <Form.Control
                                                placeholder="Pincode"
                                                className="bg-black text-white border-secondary"
                                                value={address.pincode}
                                                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                                                required
                                            />
                                        </Col>
                                    </Row>

                                    <div className="d-flex justify-content-between mb-2">
                                        <span>Subtotal</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-4">
                                        <span>Shipping</span>
                                        <span className="text-success">{total > 50 ? 'FREE' : '$10.00'}</span>
                                    </div>
                                    <hr className="bg-secondary" />
                                    <div className="d-flex justify-content-between mb-4 h4 fw-bold">
                                        <span>Total</span>
                                        <span className="text-primary-color">${(total > 50 ? total : total + 10).toFixed(2)}</span>
                                    </div>

                                    <Button type="submit" className="w-100 py-3 fw-bold hero-btn">
                                        Place Order
                                    </Button>
                                </Form>
                            </Card>
                        </Col>
                    </Row>
                )}
            </Container>
        </AnimatedPage>
    );
};

export default Cart;
