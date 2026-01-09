import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Dropdown, ButtonGroup } from 'react-bootstrap';
import api from '../api';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../CartContext';
import AnimatedPage from '../components/AnimatedPage';
import './css/Shop.css';
import './css/Home.css';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filterCategory, setFilterCategory] = useState('');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
    const [sortBy, setSortBy] = useState('-created_at');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'large'

    const { addToWishlist } = useCart();
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const searchParam = query.get('search');

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [filterCategory, searchParam, priceRange, sortBy]);

    const fetchProducts = async () => {
        let url = `/shop/products/?ordering=${sortBy}&min_price=${priceRange.min}&max_price=${priceRange.max}&`;
        if (filterCategory) url += `category=${filterCategory}&`;
        if (searchParam) url += `search=${searchParam}&`;

        try {
            const res = await api.get(url);
            setProducts(res.data);
        } catch (error) {
            console.error("Error fetching products", error);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await api.get('/shop/categories/');
            setCategories(res.data);
        } catch (error) {
            console.error("Error fetching categories", error);
        }
    };

    const handlePriceChange = (e) => {
        setPriceRange({ ...priceRange, max: e.target.value });
    };

    return (
        <AnimatedPage>
            <div className="shop-header mb-5">
                <div className="shop-header-overlay d-flex align-items-center justify-content-center">
                    <div className="text-center text-white">
                        <h1 className="display-3 fw-bold ls-wide">THE <span className="text-primary-color">CATALOG</span></h1>
                        <p className="lead text-muted">Premium Essentials for the Modern Individual</p>
                    </div>
                </div>
            </div>

            <Container className="shop-container">
                <Row>
                    {/* Sidebar */}
                    <Col lg={3} className="mb-4">
                        <div className="shop-sidebar-refined p-4 bg-dark border border-secondary rounded">
                            <div className="mb-5">
                                <h5 className="sidebar-title mb-4">Categories</h5>
                                <ul className="filter-list-v2">
                                    <li
                                        className={`filter-item-v2 ${filterCategory === '' ? 'active' : ''}`}
                                        onClick={() => setFilterCategory('')}
                                    >
                                        All Items <span>({categories.reduce((acc, c) => acc + c.product_count, 0)})</span>
                                    </li>
                                    {categories.map(c => (
                                        <li
                                            key={c.id}
                                            className={`filter-item-v2 ${filterCategory === String(c.id) ? 'active' : ''}`}
                                            onClick={() => setFilterCategory(String(c.id))}
                                        >
                                            {c.name} <span>({c.product_count})</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mb-4">
                                <h5 className="sidebar-title mb-4">Price Filter</h5>
                                <Form.Label className="text-muted small mb-3">Max Price: ${priceRange.max}</Form.Label>
                                <Form.Range
                                    min="0"
                                    max="1000"
                                    step="10"
                                    value={priceRange.max}
                                    onChange={handlePriceChange}
                                    className="custom-range"
                                />
                                <div className="d-flex justify-content-between mt-2 text-muted small">
                                    <span>$0</span>
                                    <span>$1000</span>
                                </div>
                            </div>

                            <hr className="border-secondary my-4" />

                            <div className="d-lg-none">
                                {/* Mobile Close or similar could go here */}
                            </div>
                        </div>
                    </Col>

                    {/* Product Grid Container */}
                    <Col lg={9}>
                        {/* Toolbar */}
                        <div className="shop-toolbar d-flex flex-wrap justify-content-between align-items-center mb-5 p-3 bg-dark border border-secondary rounded">
                            <div className="d-flex align-items-center gap-3">
                                <span className="text-muted small">{products.length} Products Found</span>
                                <ButtonGroup className="d-none d-md-flex">
                                    <Button
                                        variant={viewMode === 'grid' ? 'primary' : 'outline-secondary'}
                                        size="sm"
                                        onClick={() => setViewMode('grid')}
                                    >
                                        Grid
                                    </Button>
                                    <Button
                                        variant={viewMode === 'large' ? 'primary' : 'outline-secondary'}
                                        size="sm"
                                        onClick={() => setViewMode('large')}
                                    >
                                        Focus
                                    </Button>
                                </ButtonGroup>
                            </div>

                            <div className="d-flex gap-3 align-items-center">
                                <span className="text-muted small d-none d-sm-block">Sort by:</span>
                                <Form.Select
                                    size="sm"
                                    className="bg-black text-white border-secondary sort-select"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="-created_at">Newest Arrivals</option>
                                    <option value="price">Price: Low to High</option>
                                    <option value="-price">Price: High to Low</option>
                                    <option value="name">Name: A-Z</option>
                                </Form.Select>
                            </div>
                        </div>

                        {/* Grid */}
                        <Row className={`shop-grid ${viewMode === 'large' ? 'focus-view' : ''}`}>
                            {products.length > 0 ? products.map(product => (
                                <Col
                                    key={product.id}
                                    sm={12}
                                    md={viewMode === 'large' ? 12 : 6}
                                    lg={viewMode === 'large' ? 6 : 4}
                                    className="mb-4"
                                >
                                    <Card className={`product-card ${viewMode === 'large' ? 'card-large' : ''}`}>
                                        <Button className="wish-btn" onClick={() => addToWishlist(product.id)}>❤</Button>
                                        {product.image && <Card.Img variant="top" src={product.image} loading="lazy" />}
                                        <Card.Body>
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <Card.Title className="mb-0">{product.name}</Card.Title>
                                                <span className="price-tag">${product.price}</span>
                                            </div>
                                            <Card.Text className="text-muted small line-clamp-2 mb-3">
                                                {product.description}
                                            </Card.Text>
                                            <Link to={`/products/${product.id}`}>
                                                <Button className="btn-view w-100">EXPLORE PRODUCT</Button>
                                            </Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            )) : (
                                <div className="text-center py-5">
                                    <h3 className="text-muted">No products match your criteria.</h3>
                                    <Button variant="link" onClick={() => {
                                        setFilterCategory('');
                                        setPriceRange({ min: 0, max: 1000 });
                                    }}>Clear Filters</Button>
                                </div>
                            )}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </AnimatedPage>
    );
};

export default Shop;
