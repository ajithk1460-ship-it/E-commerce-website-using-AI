import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table, Spinner } from 'react-bootstrap';
import api from '../api';
import AnimatedPage from '../components/AnimatedPage';
import './css/AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/shop/analytics/')
            .then(res => {
                setStats(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <Container className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
        </Container>
    );

    if (!stats) return <Container className="text-center mt-5 text-white">Access Denied.</Container>;

    return (
        <AnimatedPage>
            <Container className="admin-dash mt-5 mb-5">
                <h1 className="display-4 text-white mb-5 fw-bold">Store <span className="text-primary-color">Analytics</span></h1>

                <Row className="mb-5">
                    <Col md={3}>
                        <Card className="stat-card bg-dark text-white border-secondary">
                            <Card.Body>
                                <Card.Title className="text-muted small text-uppercase">Total Revenue</Card.Title>
                                <Card.Text className="h3 fw-bold">${stats.total_revenue.toFixed(2)}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="stat-card bg-dark text-white border-secondary">
                            <Card.Body>
                                <Card.Title className="text-muted small text-uppercase">Orders</Card.Title>
                                <Card.Text className="h3 fw-bold">{stats.total_orders}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="stat-card bg-dark text-white border-secondary">
                            <Card.Body>
                                <Card.Title className="text-muted small text-uppercase">Products</Card.Title>
                                <Card.Text className="h3 fw-bold">{stats.total_products}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="stat-card bg-dark text-white border-secondary">
                            <Card.Body>
                                <Card.Title className="text-muted small text-uppercase">Active Users</Card.Title>
                                <Card.Text className="h3 fw-bold">{stats.total_users}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <div className="recent-activity p-4 bg-dark border border-secondary rounded">
                    <h3 className="text-white mb-4">Inquiry Overview</h3>
                    <p className="text-muted">No recent inquiries to display.</p>
                </div>
            </Container>
        </AnimatedPage>
    );
};

export default AdminDashboard;
