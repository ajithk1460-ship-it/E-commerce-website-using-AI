import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import './css/About.css';

const About = () => {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const Values = [
        {
            title: "Sustainability",
            desc: "Committed to eco-friendly materials and ethical manufacturing processes.",
            icon: "🌿"
        },
        {
            title: "Innovation",
            desc: "Always pushing the boundaries of contemporary fashion design.",
            icon: "✨"
        },
        {
            title: "Quality",
            desc: "Meticulous craftsmanship in every stitch, ensuring longevity and comfort.",
            icon: "💎"
        }
    ];

    return (
        <AnimatedPage>
            <div className="about-page">
                {/* Hero Section */}
                <div className="about-hero">
                    <Container>
                        <motion.div
                            className="about-hero-content"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="display-1 fw-bold text-white mb-3">WE ARE <span className="primary-gradient-text">CLOTHSHOP</span></h1>
                            <p className="lead fs-3 text-light-50">Redefining modern elegance through sustainable innovation.</p>
                        </motion.div>
                    </Container>
                </div>

                <Container className="py-5 my-5">
                    {/* Mission/Vision Section */}
                    <Row className="align-items-center mb-5">
                        <Col lg={6}>
                            <motion.div {...fadeIn}>
                                <h2 className="section-title text-white">Our Mission</h2>
                                <p className="lead text-muted mb-4">
                                    At ClothShop, we believe that fashion should be a force for good. Our mission is to provide high-quality, stylish apparel that doesn't compromise the planet or the people who make it.
                                </p>
                                <p className="text-muted">
                                    Founded in 2024, we started with a simple goal: to create a curated collection of essentials that feel as good as they look. Today, we continue to innovate by integrating cutting-edge materials with timeless silhouettes.
                                </p>
                            </motion.div>
                        </Col>
                        <Col lg={6}>
                            <motion.div
                                className="glass-card mt-4 mt-lg-0"
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h3 className="text-primary-color mb-3">"Style is a way to say who you are without having to speak."</h3>
                                <p className="mb-0 text-light-50">— Rachel Zoe</p>
                            </motion.div>
                        </Col>
                    </Row>

                    {/* Values Section */}
                    <div className="py-5">
                        <motion.div className="text-center mb-5" {...fadeIn}>
                            <h2 className="section-title text-white">Our Core Values</h2>
                        </motion.div>
                        <Row className="g-4">
                            {Values.map((value, index) => (
                                <Col md={4} key={index}>
                                    <motion.div
                                        className="glass-card h-100 text-center"
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 * index }}
                                    >
                                        <div className="value-icon">{value.icon}</div>
                                        <h4 className="text-white mb-3">{value.title}</h4>
                                        <p className="text-muted mb-0">{value.desc}</p>
                                    </motion.div>
                                </Col>
                            ))}
                        </Row>
                    </div>

                    {/* Stats or Community Section */}
                    <Row className="py-5 mt-5">
                        <Col className="text-center">
                            <motion.div
                                className="p-5 rounded-5"
                                style={{ background: 'linear-gradient(rgba(0,123,255,0.1), transparent)' }}
                                {...fadeIn}
                            >
                                <h2 className="display-4 fw-bold text-white mb-3">Join Our Community</h2>
                                <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
                                    Experience the future of fashion. Join thousands of style enthusiasts who choose ClothShop for their daily inspiration.
                                </p>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </AnimatedPage>
    );
};

export default About;
