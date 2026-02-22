import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="container mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-accent mx-auto mb-6 flex items-center justify-center">
          <ShoppingBag size={32} className="text-accent-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/products">
          <Button className="rounded-xl px-8">Browse Products</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 bg-card p-4 rounded-xl border border-border hover:shadow-soft transition-all">
              <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-1 min-w-0">
                <Link to={`/products/${product.id}`} className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
                  {product.name}
                </Link>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <p className="font-bold text-primary mt-1">₹{product.price.toLocaleString()}</p>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => removeFromCart(product.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all">
                  <Trash2 size={16} />
                </button>
                <div className="flex items-center border border-border rounded-lg overflow-hidden">
                  <button onClick={() => updateQuantity(product.id, quantity - 1)} className="px-2 py-1 text-foreground hover:bg-accent transition-colors"><Minus size={14} /></button>
                  <span className="px-3 text-sm font-semibold text-foreground bg-secondary">{quantity}</span>
                  <button onClick={() => updateQuantity(product.id, quantity + 1)} className="px-2 py-1 text-foreground hover:bg-accent transition-colors"><Plus size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card p-6 rounded-xl border border-border h-fit sticky top-20 shadow-soft">
          <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm text-muted-foreground">
                <span className="truncate mr-2">{product.name} × {quantity}</span>
                <span>₹{(product.price * quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4 flex justify-between font-bold text-foreground text-lg">
            <span>Total</span>
            <span className="text-primary">₹{totalPrice.toLocaleString()}</span>
          </div>
          <Link to="/checkout" className="block mt-6">
            <Button className="w-full rounded-xl" size="lg">Proceed to Checkout</Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Cart;
