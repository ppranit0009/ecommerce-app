import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Load cart from localStorage for non-authenticated users
  useEffect(() => {
    if (!isAuthenticated) {
      const localCart = localStorage.getItem('cart');
      if (localCart) {
        setCart(JSON.parse(localCart));
      }
    }
  }, [isAuthenticated]);

  // Save cart to localStorage when it changes (for non-authenticated users)
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, isAuthenticated]);

  // Fetch cart from server when authenticated
  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      setLoading(true);
      const response = await api.get('/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Add item to cart
  const addToCart = async (product, quantity = 1) => {
    if (isAuthenticated) {
      try {
        const response = await api.post('/cart/add', {
          productId: product._id,
          quantity,
        });
        setCart(response.data);
        toast.success('Added to cart!');
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to add to cart');
      }
    } else {
      // Handle local cart for non-authenticated users
      setCart((prevCart) => {
        const existingItem = prevCart.items.find(
          (item) => item.product._id === product._id
        );

        let newItems;
        if (existingItem) {
          newItems = prevCart.items.map((item) =>
            item.product._id === product._id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          newItems = [...prevCart.items, { product, quantity, price: product.price }];
        }

        const totalAmount = newItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );

        return { items: newItems, totalAmount };
      });
      toast.success('Added to cart!');
    }
  };

  // Update item quantity
  const updateQuantity = async (itemId, quantity) => {
    if (isAuthenticated) {
      try {
        const response = await api.put(`/cart/update/${itemId}`, { quantity });
        setCart(response.data);
      } catch (error) {
        toast.error('Failed to update cart');
      }
    } else {
      setCart((prevCart) => {
        const newItems = quantity <= 0
          ? prevCart.items.filter((item) => item.product._id !== itemId)
          : prevCart.items.map((item) =>
              item.product._id === itemId ? { ...item, quantity } : item
            );

        const totalAmount = newItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );

        return { items: newItems, totalAmount };
      });
    }
  };

  // Remove item from cart
  const removeFromCart = async (itemId) => {
    if (isAuthenticated) {
      try {
        const response = await api.delete(`/cart/remove/${itemId}`);
        setCart(response.data);
        toast.success('Item removed from cart');
      } catch (error) {
        toast.error('Failed to remove item');
      }
    } else {
      setCart((prevCart) => {
        const newItems = prevCart.items.filter(
          (item) => item.product._id !== itemId
        );
        const totalAmount = newItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
        return { items: newItems, totalAmount };
      });
      toast.success('Item removed from cart');
    }
  };

  // Clear cart
  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        const response = await api.delete('/cart/clear');
        setCart(response.data);
      } catch (error) {
        toast.error('Failed to clear cart');
      }
    } else {
      setCart({ items: [], totalAmount: 0 });
      localStorage.removeItem('cart');
    }
  };

  // Sync local cart to server after login
  const syncCartToServer = async () => {
    if (!isAuthenticated || cart.items.length === 0) return;
    
    try {
      for (const item of cart.items) {
        await api.post('/cart/add', {
          productId: item.product._id,
          quantity: item.quantity,
        });
      }
      localStorage.removeItem('cart');
      await fetchCart();
    } catch (error) {
      console.error('Error syncing cart:', error);
    }
  };

  const cartCount = cart.items.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cart,
    cartCount,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    syncCartToServer,
    fetchCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
