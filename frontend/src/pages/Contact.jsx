import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import './css/Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Inquiry sent! We will get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <AnimatedPage>
            <div className="contact-page-wrapper">
                <Container fluid className="p-0">
                    <Row className="g-0 min-vh-100">
                        {/* Left Side: Visual & Info */}
                        <Col lg={6} className="contact-visual d-none d-lg-block">
                            <div className="visual-overlay">
                                <div className="visual-content p-5">
                                    <motion.h1
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="display-3 fw-bold text-white mb-4"
                                    >
                                        GET IN <span className="text-primary-color">TOUCH</span>
                                    </motion.h1>
                                    <motion.p
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="lead text-light mb-5"
                                    >
                                        We're here to elevate your style journey. Visit our studio or reach out online.
                                    </motion.p>

                                    <div className="contact-details mt-5">
                                        <div className="detail-item mb-4">
                                            <h5 className="text-primary-color text-uppercase small ls-wide">Studio Address</h5>
                                            <p className="text-white">123 Fashion District, Manhattan, NY</p>
                                        </div>
                                        <div className="detail-item mb-4">
                                            <h5 className="text-primary-color text-uppercase small ls-wide">Business Hours</h5>
                                            <p className="text-white">Mon — Fri: 10AM - 8PM<br />Sat — Sun: 11AM - 6PM</p>
                                        </div>
                                        <div className="detail-item">
                                            <h5 className="text-primary-color text-uppercase small ls-wide">Direct Contact</h5>
                                            <p className="text-white">support@clothshop.com<br />+1 (212) 555-0198</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Col>

                        {/* Right Side: Form */}
                        <Col lg={6} className="d-flex align-items-center justify-content-center bg-black">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="contact-form-container p-5 w-100"
                                style={{ maxWidth: '600px' }}
                            >
                                <div className="mb-5">
                                    <h2 className="text-white fw-bold mb-2">Send a Message</h2>
                                    <p className="text-muted">Fill out the form below and our team will respond within 24 hours.</p>
                                </div>

                                <Form onSubmit={handleSubmit} className="modern-form">
                                    <Form.Group className="mb-4">
                                        <Form.Label className="text-muted small text-uppercase fw-bold">Full Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="John Doe"
                                            className="custom-input"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label className="text-muted small text-uppercase fw-bold">Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="john@example.com"
                                            className="custom-input"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-5">
                                        <Form.Label className="text-muted small text-uppercase fw-bold">Your Message</Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={5}
                                            placeholder="How can we help you?"
                                            className="custom-input"
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            required
                                        />
                                    </Form.Group>

                                    <Button variant="primary" type="submit" className="w-100 py-3 fw-bold hero-btn contact-submit">
                                        SEND INQUIRY
                                    </Button>
                                </Form>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </AnimatedPage>
    );
};

export default Contact;
