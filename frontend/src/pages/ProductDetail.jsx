import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Image, Card, Breadcrumb, Modal, Table, Accordion } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { useCart } from '../CartContext';
import AnimatedPage from '../components/AnimatedPage';
import './css/ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart: contextAddToCart, addToWishlist, isInWishlist } = useCart();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [showSizeGuide, setShowSizeGuide] = useState(false);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

    useEffect(() => {
        api.get(`/shop/products/${id}/`)
            .then(res => {
                setProduct(res.data);
                fetchRelated(res.data.category);
                fetchReviews();
            })
            .catch(err => console.error(err));
    }, [id]);

    const fetchReviews = () => {
        api.get(`/shop/reviews/?product=${id}`)
            .then(res => setReviews(res.data))
            .catch(err => console.error(err));
    };

    const fetchRelated = (categoryId) => {
        api.get(`/shop/products/?category=${categoryId}`)
            .then(res => {
                const related = res.data.filter(p => p.id !== parseInt(id));
                setRelatedProducts(related.slice(0, 3)); // Show max 3
            })
            .catch(err => console.error(err));
    };

    const handleAddToCart = () => {
        contextAddToCart(product, 1);
        alert('Added to cart!');
    };

    const handleWishlist = () => {
        addToWishlist(product.id);
    };

    const submitReview = (e) => {
        e.preventDefault();
        api.post('/shop/reviews/', { ...newReview, product: product.id })
            .then(() => {
                setShowReviewModal(false);
                setNewReview({ rating: 5, comment: '' });
                fetchReviews();
                alert('Review submitted!');
            })
            .catch(err => {
                console.error(err);
                alert('Login required to post reviews.');
            });
    };

    const schemaData = product ? {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "image": product.image,
        "description": product.description,
        "offers": {
            "@type": "Offer",
            "priceCurrency": "USD",
            "price": product.price
        }
    } : null;

    if (!product) return <div className="text-center mt-5 text-white">Loading...</div>;

    return (
        <AnimatedPage>
            <Container className="mt-5">
                {/* SEO Schema */}
                <script type="application/ld+json">
                    {JSON.stringify(schemaData)}
                </script>

                <Breadcrumb className="mb-4">
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Home</Breadcrumb.Item>
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/shop" }}>Shop</Breadcrumb.Item>
                    <Breadcrumb.Item active>{product.name}</Breadcrumb.Item>
                </Breadcrumb>

                <Row>
                    {/* Left Column: Image */}
                    <Col md={7} className="mb-4">
                        {product.image ? (
                            <div className="product-image-container">
                                <Image src={product.image} alt={product.name} fluid className="product-image shadow-sm" loading="lazy" />
                            </div>
                        ) : (
                            <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '400px' }}>No Image</div>
                        )}
                    </Col>

                    {/* Right Column: Details */}
                    <Col md={5}>
                        <div className="sticky-top" style={{ top: '20px', zIndex: 1 }}>
                            <h1 className="product-title display-5 mb-3">{product.name}</h1>
                            <div className="d-flex align-items-center mb-3">
                                <span className="product-price me-3">${product.price}</span>
                                <span className="badge badge-stock">In Stock</span>
                            </div>

                            <p className="lead text-muted mb-4">{product.description}</p>

                            <div className="d-grid gap-2">
                                <div className="d-flex gap-2">
                                    <Button className="btn-add-cart flex-grow-1" size="lg" onClick={handleAddToCart}>
                                        Add to Cart - ${product.price}
                                    </Button>
                                    <Button variant="outline-primary" className={`btn-detail-wish ${isInWishlist(product.id) ? 'active' : ''}`} onClick={handleWishlist}>
                                        ❤
                                    </Button>
                                </div>
                                <div className="d-flex justify-content-between align-items-center">
                                    <small className="text-muted">Free shipping on orders over $50</small>
                                    <Button variant="link" size="sm" onClick={() => setShowSizeGuide(true)}>Size Guide</Button>
                                </div>
                            </div>

                            <hr className="my-4 bg-secondary" />

                            <div className="mb-3 text-muted">
                                <strong>Category:</strong> {product.category_name || 'General'}
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* Content Sections: Reviews & FAQ */}
                <Row className="mt-5">
                    <Col md={6} className="mb-4">
                        <div className="p-4 border border-secondary rounded bg-dark h-100">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h3>Customer Reviews</h3>
                                {localStorage.getItem('access_token') && (
                                    <Button variant="outline-primary" size="sm" onClick={() => setShowReviewModal(true)}>Write a Review</Button>
                                )}
                            </div>
                            {reviews.length > 0 ? (
                                <div className="reviews-list">
                                    {reviews.map(review => (
                                        <div key={review.id} className="mb-3 border-bottom border-secondary pb-2">
                                            <div className="d-flex justify-content-between">
                                                <strong>{review.user_name}</strong>
                                                <span className="text-warning">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                                            </div>
                                            <p className="small mb-1">{review.comment}</p>
                                            <small className="text-muted">{new Date(review.created_at).toLocaleDateString()}</small>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted">No reviews yet. Be the first to review!</p>
                            )}
                        </div>
                    </Col>
                    <Col md={6} className="mb-4">
                        <h3>Frequently Asked Questions</h3>
                        <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>Shipping & Delivery</Accordion.Header>
                                <Accordion.Body>
                                    We offer free shipping on orders over $50. Standard delivery takes 3-5 business days.
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="1">
                                <Accordion.Header>Returns Policy</Accordion.Header>
                                <Accordion.Body>
                                    You can return any item within 30 days of purchase if it is unused and in its original packaging.
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="2">
                                <Accordion.Header>Materials & Care</Accordion.Header>
                                <Accordion.Body>
                                    Our products are made from high-quality sustainable materials. Please check the care label for washing instructions.
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </Col>
                </Row>
                {
                    relatedProducts.length > 0 && (
                        <Row className="mt-5 related-products-section">
                            <h3>Related Products</h3>
                            {relatedProducts.map(rp => (
                                <Col key={rp.id} sm={6} md={4} className="mb-3">
                                    <Card className="product-card">
                                        <Button className="wish-btn" onClick={() => addToWishlist(rp.id)}>❤</Button>
                                        {rp.image && <Card.Img variant="top" src={rp.image} loading="lazy" style={{ height: '200px', objectFit: 'cover' }} />}
                                        <Card.Body>
                                            <Card.Title>{rp.name}</Card.Title>
                                            <Card.Text className="card-text">${rp.price}</Card.Text>
                                            <Link to={`/products/${rp.id}`}>
                                                <Button className="btn-view w-100">View Details</Button>
                                            </Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    )
                }
                {/* Size Guide Modal */}
                <Modal show={showSizeGuide} onHide={() => setShowSizeGuide(false)} centered contentClassName="bg-dark text-white border-secondary">
                    <Modal.Header closeButton closeVariant="white" className="border-secondary">
                        <Modal.Title>Size Guide</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Table striped bordered hover size="sm" variant="dark">
                            <thead>
                                <tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th></tr>
                            </thead>
                            <tbody>
                                <tr><td>S</td><td>34-36</td><td>28-30</td></tr>
                                <tr><td>M</td><td>38-40</td><td>32-34</td></tr>
                                <tr><td>L</td><td>42-44</td><td>36-38</td></tr>
                                <tr><td>XL</td><td>46-48</td><td>40-42</td></tr>
                            </tbody>
                        </Table>
                    </Modal.Body>
                </Modal>

                {/* Review Modal */}
                <Modal show={showReviewModal} onHide={() => setShowReviewModal(false)} centered contentClassName="bg-dark text-white border-secondary">
                    <Modal.Header closeButton closeVariant="white" className="border-secondary">
                        <Modal.Title>Write a Review</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <form onSubmit={submitReview}>
                            <div className="mb-3">
                                <label className="form-label">Rating</label>
                                <select className="form-select bg-black text-white border-secondary" value={newReview.rating} onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}>
                                    <option value="5">5 Stars</option>
                                    <option value="4">4 Stars</option>
                                    <option value="3">3 Stars</option>
                                    <option value="2">2 Stars</option>
                                    <option value="1">1 Star</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Comment</label>
                                <textarea className="form-control bg-black text-white border-secondary" rows="3" required value={newReview.comment} onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}></textarea>
                            </div>
                            <Button variant="primary" type="submit" className="w-100">Submit Review</Button>
                        </form>
                    </Modal.Body>
                </Modal>
            </Container>
        </AnimatedPage>
    );
};

export default ProductDetail;
