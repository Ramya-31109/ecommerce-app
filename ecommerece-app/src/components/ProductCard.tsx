import { Product } from '../types/products';
interface ProductCardProps {
  product: Product;
  onAddToCart: () => void; // Tell the parent App to add this item
  isPresentInCart: boolean; // To know if this product is already in the cart
  onRemoveFromCart: () => void; 
  onIncreaseQty: () => void;
  onDecreaseQty: () => void;
  quantity: number;
  // Tell the parent App to remove this item
}

export function ProductCard({ product, onAddToCart,isPresentInCart,onRemoveFromCart, onIncreaseQty, onDecreaseQty, quantity }: ProductCardProps) {
    console.log("Rendering ProductCard for:", product, "Is in cart?");
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="card-footer">
        <span className="price">${product.price}</span>
        {isPresentInCart ? (
          <div className="quantity-controls">
            <button onClick={onDecreaseQty}>-</button>
            <span>{quantity}</span>
            <button onClick={onIncreaseQty}>+</button>
            <button onClick={onRemoveFromCart}>Remove from Cart</button>
          </div>
        ) : (
          <button onClick={onAddToCart}>Add to Cart</button>
        )}
      </div>
    </div>
  );
}