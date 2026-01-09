import React, { createContext, useContext, useState, useEffect } from 'react';
import api from './api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const isAuthenticated = !!localStorage.getItem('access_token');

    useEffect(() => {
        // Load cart from localStorage
        const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(storedCart);

        // Load wishlist from API if authenticated
        if (isAuthenticated) {
            fetchWishlist();
        }
    }, [isAuthenticated]);

    const fetchWishlist = async () => {
        try {
            const res = await api.get('/shop/wishlist/');
            setWishlist(res.data);
        } catch (err) {
            console.error("Error fetching wishlist", err);
        }
    };

    const addToCart = (product, quantity = 1) => {
        setCart(prevCart => {
            const existing = prevCart.find(item => item.product.id === product.id);
            let newCart;
            if (existing) {
                newCart = prevCart.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            } else {
                newCart = [...prevCart, { product, quantity }];
            }
            localStorage.setItem('cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => {
            const newCart = prevCart.filter(item => item.product.id !== productId);
            localStorage.setItem('cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const updateCartQuantity = (productId, delta) => {
        setCart(prevCart => {
            const newCart = prevCart.map(item =>
                item.product.id === productId
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            );
            localStorage.setItem('cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('cart');
    };

    const addToWishlist = async (productId) => {
        if (!isAuthenticated) {
            alert("Please login to add to wishlist.");
            return;
        }
        try {
            await api.post('/shop/wishlist/', { product: productId });
            fetchWishlist();
        } catch (err) {
            console.error(err);
            alert("Item already in wishlist or error occurred.");
        }
    };

    const removeFromWishlist = async (wishlistId) => {
        try {
            await api.delete(`/shop/wishlist/${wishlistId}/`);
            fetchWishlist();
        } catch (err) {
            console.error(err);
        }
    };

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.product === productId);
    };

    return (
        <CartContext.Provider value={{
            cart,
            wishlist,
            addToCart,
            removeFromCart,
            updateCartQuantity,
            clearCart,
            addToWishlist,
            removeFromWishlist,
            isInWishlist,
            fetchWishlist
        }}>
            {children}
        </CartContext.Provider>
    );
};
