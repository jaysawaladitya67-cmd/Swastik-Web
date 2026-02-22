import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Minus, Plus, CheckCircle } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground text-lg">Product not found.</p>
        <Link to="/products" className="text-primary hover:underline mt-4 inline-block">Back to Products</Link>
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
  };

  return (
    <main className="container mx-auto px-4 py-10">
      <Link to="/products" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 mb-8 transition-colors text-sm font-medium">
        <ArrowLeft size={16} /> Back to Products
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square rounded-2xl overflow-hidden bg-muted border border-border">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold text-foreground mb-3">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mb-4">₹{product.price.toLocaleString()}</p>
          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>
          <p className="text-sm mb-6">
            {product.stock > 0 ? (
              <span className="text-success font-medium inline-flex items-center gap-1"><CheckCircle size={14} /> In Stock ({product.stock} available)</span>
            ) : (
              <span className="text-destructive font-medium">Out of Stock</span>
            )}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-border rounded-xl overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3.5 py-2.5 text-foreground hover:bg-accent transition-colors">
                <Minus size={16} />
              </button>
              <span className="px-5 py-2.5 font-semibold text-foreground bg-secondary">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-3.5 py-2.5 text-foreground hover:bg-accent transition-colors">
                <Plus size={16} />
              </button>
            </div>
            <Button onClick={handleAdd} size="lg" className="gap-2 rounded-xl px-8" disabled={product.stock === 0}>
              <ShoppingCart size={18} /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
