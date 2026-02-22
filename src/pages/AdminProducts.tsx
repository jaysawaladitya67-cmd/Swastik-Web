import { useState } from "react";
import { products as initialProducts, Product } from "@/data/products";
import { Pencil, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminProducts = () => {
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "", image: "", stock: "" });

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", description: "", price: "", category: "", image: "", stock: "" });
    setShowForm(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({ name: p.name, description: p.description, price: String(p.price), category: p.category, image: p.image, stock: String(p.stock) });
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: editing?.id || Date.now().toString(),
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category,
      image: form.image || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
      stock: Number(form.stock),
    };
    if (editing) {
      setProductList((prev) => prev.map((p) => (p.id === editing.id ? product : p)));
    } else {
      setProductList((prev) => [...prev, product]);
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => setProductList((prev) => prev.filter((p) => p.id !== id));

  return (
    <main className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Products</h1>
          <p className="text-muted-foreground mt-1">{productList.length} products</p>
        </div>
        <Button onClick={openAdd} className="gap-1.5 rounded-xl"><Plus size={16} /> Add Product</Button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="bg-card p-6 rounded-2xl border border-border shadow-card mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: "name", label: "Name" },
            { name: "category", label: "Category" },
            { name: "price", label: "Price (₹)", type: "number" },
            { name: "stock", label: "Stock", type: "number" },
            { name: "image", label: "Image URL" },
          ].map((f) => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-foreground mb-1.5">{f.label}</label>
              <input
                type={f.type || "text"}
                required={f.name !== "image"}
                value={(form as Record<string, string>)[f.name]}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring h-20 resize-none transition-all"
            />
          </div>
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit" className="rounded-xl">{editing ? "Update" : "Add"} Product</Button>
            <Button type="button" variant="outline" className="rounded-xl" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary text-left">
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Product</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Category</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Price</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Stock</th>
                <th className="py-3.5 px-4 text-muted-foreground font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {productList.map((p) => (
                <tr key={p.id} className="border-b border-border/50 hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 text-foreground font-medium">{p.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">{p.category}</td>
                  <td className="py-3 px-4 text-foreground font-medium">₹{p.price.toLocaleString()}</td>
                  <td className="py-3 px-4 text-foreground">{p.stock}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-all"><Pencil size={16} /></button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default AdminProducts;
