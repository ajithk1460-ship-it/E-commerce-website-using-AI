import React, { useState } from 'react';
import { Navbar, Container, Nav, Form, FormControl, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import api from '../api';
import './css/Header.css';

const Header = () => {
    const navigate = useNavigate();
    const { cart, wishlist } = useCart();
    const [searchTerm, setSearchTerm] = useState('');
    const [isStaff, setIsStaff] = useState(false);
    const isAuthenticated = !!localStorage.getItem('access_token');

    React.useEffect(() => {
        if (isAuthenticated) {
            api.get('/auth/profile/')
                .then(res => setIsStaff(res.data.is_staff))
                .catch(err => console.error(err));
        }
    }, [isAuthenticated]);

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        navigate('/login');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${searchTerm}`);
        }
    };

    return (
        <Navbar expand="lg" className="navbar-custom" variant="dark">
            <Container>
                <Navbar.Brand as={Link} to="/">ClothShop</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Form className="d-flex mx-auto search-form" onSubmit={handleSearch}>
                        <FormControl
                            type="search"
                            placeholder="Find products..."
                            className="search-input"
                            aria-label="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Form>
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/shop">Shop</Nav.Link>
                        <Nav.Link as={Link} to="/about">About</Nav.Link>
                        <Nav.Link as={Link} to="/wishlist" className="wishlist-icon position-relative">
                            <span className="heart-icon">❤</span>
                            {wishlist.length > 0 && (
                                <Badge pill bg="primary" className="badge-notification">
                                    {wishlist.length}
                                </Badge>
                            )}
                        </Nav.Link>
                        <Nav.Link as={Link} to="/cart" className="position-relative">
                            Cart
                            {cart.length > 0 && (
                                <Badge pill bg="primary" className="badge-notification">
                                    {cart.reduce((acc, item) => acc + item.quantity, 0)}
                                </Badge>
                            )}
                        </Nav.Link>
                        {isAuthenticated ? (
                            <>
                                {isStaff && <Nav.Link as={Link} to="/admin-dash" className="text-primary-color fw-bold">Admin Dash</Nav.Link>}
                                <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
                                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/register">Register</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
