import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    navigate("/order-success");
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <main className="container mx-auto px-4 py-10 max-w-2xl">
      <h1 className="text-3xl font-bold text-foreground mb-2">Checkout</h1>
      <p className="text-muted-foreground mb-8">Complete your order</p>
      <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 shadow-card space-y-5">
        {[
          { name: "name", label: "Full Name", type: "text" },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "address", label: "Address", type: "text" },
          { name: "city", label: "City", type: "text" },
          { name: "pincode", label: "PIN Code", type: "text" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
            <input
              name={field.name}
              type={field.type}
              required
              value={(form as Record<string, string>)[field.name]}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
          </div>
        ))}

        <div className="bg-accent rounded-xl p-4 mt-6">
          <div className="flex justify-between font-bold text-lg text-foreground">
            <span>Total</span>
            <span className="text-primary">₹{totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full rounded-xl gap-2 mt-4">
          <CreditCard size={18} /> Place Order (Demo)
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          This is a demo. No real payment will be processed.
        </p>
      </form>
    </main>
  );
};

export default Checkout;
