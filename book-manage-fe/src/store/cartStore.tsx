import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Book } from '../types/book';

export interface CartItem {
    book: Book;
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: 'ADD_ITEM'; payload: { book: Book; quantity: number } }
    | { type: 'REMOVE_ITEM'; payload: { bookId: number } }
    | { type: 'UPDATE_QUANTITY'; payload: { bookId: number; quantity: number } }
    | { type: 'CLEAR_CART' }
    | { type: 'LOAD_CART'; payload: CartItem[] };

const CART_STORAGE_KEY = 'bookstore_cart';

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existing = state.items.find((i) => i.book.bookId === action.payload.book.bookId);
            if (existing) {
                return {
                    items: state.items.map((i) =>
                        i.book.bookId === action.payload.book.bookId
                            ? { ...i, quantity: i.quantity + action.payload.quantity }
                            : i
                    ),
                };
            }
            return { items: [...state.items, { book: action.payload.book, quantity: action.payload.quantity }] };
        }
        case 'REMOVE_ITEM':
            return { items: state.items.filter((i) => i.book.bookId !== action.payload.bookId) };
        case 'UPDATE_QUANTITY':
            return {
                items: state.items.map((i) =>
                    i.book.bookId === action.payload.bookId ? { ...i, quantity: action.payload.quantity } : i
                ),
            };
        case 'CLEAR_CART':
            return { items: [] };
        case 'LOAD_CART':
            return { items: action.payload };
        default:
            return state;
    }
}

interface CartContextType {
    items: CartItem[];
    addItem: (book: Book, quantity: number) => void;
    removeItem: (bookId: number) => void;
    updateQuantity: (bookId: number, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    // Load cart from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(CART_STORAGE_KEY);
        if (saved) {
            try {
                const items = JSON.parse(saved) as CartItem[];
                dispatch({ type: 'LOAD_CART', payload: items });
            } catch {
                // ignore invalid data
            }
        }
    }, []);

    // Save cart to localStorage on change
    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    }, [state.items]);

    const addItem = (book: Book, quantity: number) =>
        dispatch({ type: 'ADD_ITEM', payload: { book, quantity } });

    const removeItem = (bookId: number) =>
        dispatch({ type: 'REMOVE_ITEM', payload: { bookId } });

    const updateQuantity = (bookId: number, quantity: number) =>
        dispatch({ type: 'UPDATE_QUANTITY', payload: { bookId, quantity } });

    const clearCart = () => dispatch({ type: 'CLEAR_CART' });

    const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const totalAmount = state.items.reduce((sum, i) => sum + i.book.price * i.quantity, 0);

    return (
        <CartContext.Provider
      value= {{ items: state.items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalAmount }
}
    >
    { children }
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};
