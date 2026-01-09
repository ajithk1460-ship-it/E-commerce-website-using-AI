import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send 'email' since USERNAME_FIELD is set to 'email' in the User model
            const res = await api.post('/auth/login/', { email, password });
            localStorage.setItem('access_token', res.data.access);
            localStorage.setItem('refresh_token', res.data.refresh);
            window.location.href = '/'; // Force refresh to update Header state
        } catch (error) {
            // Show detailed error message from API
            if (error.response && error.response.data) {
                const errors = error.response.data;
                if (errors.detail) {
                    alert('Login failed: ' + errors.detail);
                } else {
                    const errorMessages = Object.entries(errors)
                        .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
                        .join('\n');
                    alert('Login failed:\n' + errorMessages);
                }
            } else {
                alert('Login failed. Please try again.');
            }
            console.error(error);
        }
    };

    return (
        <Container className="mt-5">
            <h2>Login</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </Form.Group>
                <Button variant="primary" type="submit">Login</Button>
            </Form>
        </Container>
    );
};

export default Login;
