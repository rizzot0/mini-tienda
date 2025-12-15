import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Product } from '../types';

interface CartItem extends Product {
  quantity: number;
  size?: string; // Optional size for apparel
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, size?: string) => void;
  removeItem: (productId: string, size?: string) => void;
  clearCart: () => void;
  total: number;
  cartCount: number;
  isCartOpen: boolean;
  toggleCart: () => void;
  checkoutWhatsApp: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, size?: string) => {
    setItems(current => {
      const existingItem = current.find(item => item.id === product.id && item.size === size);
      if (existingItem) {
        return current.map(item => 
          (item.id === product.id && item.size === size)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1, size }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (productId: string, size?: string) => {
    setItems(current => current.filter(item => !(item.id === productId && item.size === size)));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => sum + ((item.price || 0) * item.quantity), 0);
  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const checkoutWhatsApp = () => {
    let message = "Hola! Quiero realizar el siguiente pedido en Heaven:\n\n";
    
    items.forEach(item => {
      const subtotal = (item.price || 0) * item.quantity;
      const sizeInfo = item.size ? `(Talla ${item.size})` : '';
      message += `• ${item.quantity}x ${item.name} ${sizeInfo} - $${subtotal.toLocaleString('es-CL')}\n`;
    });

    message += `\n*TOTAL: $${total.toLocaleString('es-CL')}*\n\n`;
    message += "¿Cómo podemos coordinar el pago y envío?";

    const whatsappUrl = `https://wa.me/56912345678?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, total, cartCount, isCartOpen, toggleCart, checkoutWhatsApp }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
