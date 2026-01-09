import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table } from 'react-bootstrap';
import api from '../api';
import AnimatedPage from '../components/AnimatedPage';
import './css/Profile.css';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        api.get('/auth/profile/')
            .then(res => setUser(res.data))
            .catch(err => console.error(err));

        api.get('/shop/orders/')
            .then(res => setOrders(res.data))
            .catch(err => console.error(err));
    }, []);

    if (!user) return <div className="text-center mt-5 text-white">Loading...</div>;

    return (
        <AnimatedPage>
            <Container className="mt-5 profile-container text-white">
                <Row>
                    <Col md={4}>
                        <Card className="profile-card bg-dark text-white border-secondary mb-4 shadow">
                            <Card.Body className="text-center">
                                <div className="avatar-placeholder mb-3">
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                                <h3>{user.username}</h3>
                                <p className="text-muted">{user.email}</p>
                                {user.is_staff && <span className="badge bg-primary">Store Manager</span>}
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={8}>
                        <h2 className="mb-4 display-6">Order History</h2>
                        {orders.length === 0 ? (
                            <p className="text-muted">You haven't placed any orders yet.</p>
                        ) : (
                            <Table striped bordered hover variant="dark" className="border-secondary">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Date</th>
                                        <th>Total Items</th>
                                        <th>Total Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td>{new Date(order.created_at).toLocaleDateString()}</td>
                                            <td>{order.items.length}</td>
                                            <td className="text-primary-color fw-bold">${order.total_price}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        )}
                    </Col>
                </Row>
            </Container>
        </AnimatedPage>
    );
};

export default Profile;
