import { Link } from "react-router-dom";
import { Package, ShoppingBag, Users, TrendingUp, ArrowRight } from "lucide-react";
import { products } from "@/data/products";

const stats = [
  { label: "Total Products", value: products.length, icon: Package, color: "bg-primary/10 text-primary" },
  { label: "Total Orders", value: 24, icon: ShoppingBag, color: "bg-success/10 text-success" },
  { label: "Customers", value: 156, icon: Users, color: "bg-gold/10 text-gold" },
  { label: "Revenue", value: "₹2.4L", icon: TrendingUp, color: "bg-accent text-accent-foreground" },
];

const AdminDashboard = () => {
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage your store from here</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="bg-card p-5 rounded-xl border border-border hover:shadow-soft transition-all">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link to="/admin/products" className="bg-card p-6 rounded-xl border border-border hover:shadow-soft hover:border-primary/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <Package size={28} className="text-primary mb-3" />
              <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">Manage Products</h2>
              <p className="text-sm text-muted-foreground mt-1">Add, edit, or remove products</p>
            </div>
            <ArrowRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </Link>
        <Link to="/admin/orders" className="bg-card p-6 rounded-xl border border-border hover:shadow-soft hover:border-primary/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <ShoppingBag size={28} className="text-primary mb-3" />
              <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">Manage Orders</h2>
              <p className="text-sm text-muted-foreground mt-1">View and update order statuses</p>
            </div>
            <ArrowRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </Link>
      </div>
    </main>
  );
};

export default AdminDashboard;
