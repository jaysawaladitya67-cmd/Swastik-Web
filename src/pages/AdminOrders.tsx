import { useState } from "react";

interface Order {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered";
  date: string;
}

const mockOrders: Order[] = [
  { id: "ORD001", customer: "Rahul Sharma", items: 3, total: 7497, status: "Processing", date: "2026-02-20" },
  { id: "ORD002", customer: "Priya Patel", items: 1, total: 4999, status: "Shipped", date: "2026-02-19" },
  { id: "ORD003", customer: "Amit Kumar", items: 2, total: 2198, status: "Delivered", date: "2026-02-18" },
  { id: "ORD004", customer: "Sneha Gupta", items: 4, total: 9396, status: "Processing", date: "2026-02-17" },
];

const statusColors: Record<string, string> = {
  Processing: "bg-gold/15 text-gold",
  Shipped: "bg-primary/10 text-primary",
  Delivered: "bg-success/10 text-success",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState(mockOrders);

  const updateStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <main className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Manage Orders</h1>
        <p className="text-muted-foreground mt-1">{orders.length} orders</p>
      </div>
      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary text-left">
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Order ID</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Customer</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Items</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Total</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Status</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-border/50 hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 text-foreground font-semibold">{o.id}</td>
                  <td className="py-3 px-4 text-foreground">{o.customer}</td>
                  <td className="py-3 px-4 text-foreground">{o.items}</td>
                  <td className="py-3 px-4 text-foreground font-medium">₹{o.total.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value as Order["status"])}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-0 cursor-pointer ${statusColors[o.status]}`}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default AdminOrders;
