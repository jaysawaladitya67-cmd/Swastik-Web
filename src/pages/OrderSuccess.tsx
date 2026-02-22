import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const OrderSuccess = () => (
  <main className="container mx-auto px-4 py-20 text-center">
    <div className="w-20 h-20 rounded-full bg-success/10 mx-auto mb-6 flex items-center justify-center">
      <CheckCircle size={40} className="text-success" />
    </div>
    <h1 className="text-3xl font-bold text-foreground mb-3">Order Placed Successfully!</h1>
    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
      Thank you for shopping with Swastik Handloom. Your order has been placed and will be delivered soon.
    </p>
    <div className="flex justify-center gap-4">
      <Link to="/products">
        <Button className="rounded-xl px-8">Continue Shopping</Button>
      </Link>
      <Link to="/">
        <Button variant="outline" className="rounded-xl px-8">Go Home</Button>
      </Link>
    </div>
  </main>
);

export default OrderSuccess;
