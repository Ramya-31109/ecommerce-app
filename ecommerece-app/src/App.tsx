import React, { useState } from 'react';
import { ProductCard } from './components/ProductCard.tsx';
import { Product, CartItem } from './types/products';

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: "Cool Sneakers", price: 89, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", description: "Comfy shoes for everyday wear." },
  { id: 2, name: "Smart Watch", price: 199, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", description: "Stay connected with style." },

  { id: 3, name: "Gaming Mouse", price: 59, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500", description: "Ultra-fast response for pro gaming." },
  { id: 4, name: "Mechanical Keyboard", price: 129, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500", description: "Clicky switches for tactile typing." },
  { id: 5, name: "Wireless Headphones", price: 150, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", description: "Noise-canceling studio quality sound." }
];

function App() {
  // 1. Create a State to hold the cart items
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // 2. Logic to add an item to the cart list
  const addToCart = (product: Product) => {
    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
  };
   const removeFromCart = (product: Product) => {
    setCartItems((prev) => prev.filter((item) => item.id !== product.id));
  };
let isProductInCart = (product: Product) => 
    {
    return cartItems.some((item) => item.id === product.id);
  }
  const increaseQty = (id: number) => {
    setCartItems(prev => 
      prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    );
  };
  const decreaseQty = (id: number) => {
    setCartItems(prev => 
      prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
          .filter(item => item.quantity > 0) // Remove item if quantity becomes 0
    );
  };
  const deleteFromCart= (id: number)=>{
    setCartItems(prev => prev.filter(item => item.id !==id));
    const itemToDelete = cartItems.find(item => item.id === id);
      if(itemToDelete){ 
        alert('Removed ')
      }

  }
  return (
    <div className="app-layout">
      {/* --- SIDEBAR FOR CART --- */}
      <aside className="cart-sidebar">
        <h2>🛒 Your Cart</h2>
        <div className="cart-count-badge">
          Items: <strong>{cartItems.length}</strong>
        </div>
        <ul className="cart-list">
          {cartItems.map((item, index) => (
            <li key={index}>{item.name} - ${item.price} x {item.quantity}</li>
          ))}
        </ul>
        {cartItems.length > 0 && (
          <button className="checkout-btn">Checkout (${cartItems.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0)})</button>
        )}
      </aside>

      {/* --- MAIN PRODUCT GRID --- */}
      <main className="container">
        <header>
          <h1>TechStore Explorer</h1>
        </header>
        <div className="product-grid">
          {MOCK_PRODUCTS.map(product => {
            const cartItem = cartItems.find(item => item.id === product.id);
            return (
              <ProductCard 
                key={product.id} 
                isPresentInCart={isProductInCart(product)}
                product={product} 
                onRemoveFromCart={() => removeFromCart(product)}
                onAddToCart={() => addToCart(product)} 
                onIncreaseQty={()=> increaseQty(product.id)}
                onDecreaseQty={()=> decreaseQty(product.id)}
                quantity={cartItem?.quantity || 0}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;

