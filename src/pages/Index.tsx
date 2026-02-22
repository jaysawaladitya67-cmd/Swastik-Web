import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, Heart, Star, Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const featured = products.slice(0, 4);

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-primary-foreground rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/15 text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full mb-6 animate-fade-in">
              <Sparkles size={14} /> Premium Handwoven Textiles
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-5 leading-tight animate-fade-in">
              Handwoven with
              <br />
              Love & Tradition
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl max-w-xl mb-8 animate-fade-in" style={{ animationDelay: "0.15s" }}>
              Discover the finest handloom textiles from India's master artisans. Every thread carries centuries of tradition.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/products">
                <Button size="lg" className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold rounded-xl px-8">
                  Shop Collection <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-xl px-8">
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On orders above ₹999" },
            { icon: Shield, title: "Authentic Products", desc: "Directly from artisans" },
            { icon: Heart, title: "Handcrafted", desc: "With love & tradition" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border hover:shadow-soft transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                <f.icon size={22} className="text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Featured Products</h2>
            <p className="text-muted-foreground mt-1">Handpicked for you from our collection</p>
          </div>
          <Link to="/products" className="text-primary hover:text-primary/80 font-medium flex items-center gap-1 text-sm">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Products" },
              { value: "10K+", label: "Happy Customers" },
              { value: "50+", label: "Artisan Partners" },
              { value: "4.8★", label: "Average Rating" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl md:text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
