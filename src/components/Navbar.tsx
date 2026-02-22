import { Link } from "react-router-dom";
import { ShoppingCart, User, Menu, X, LogOut, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b transition-shadow duration-300 ${scrolled ? "shadow-soft border-border" : "border-transparent"}`}>
      <nav className="container mx-auto flex items-center justify-between px-4 py-3.5">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">S</span>
          </div>
          <span className="font-bold text-xl text-foreground tracking-tight">
            Swastik <span className="text-primary">Handloom</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link to="/" className="px-4 py-2 rounded-lg text-foreground/70 hover:text-primary hover:bg-accent transition-all font-medium text-sm">Home</Link>
          <Link to="/products" className="px-4 py-2 rounded-lg text-foreground/70 hover:text-primary hover:bg-accent transition-all font-medium text-sm">Products</Link>
          {isAdmin && (
            <Link to="/admin" className="px-4 py-2 rounded-lg text-foreground/70 hover:text-primary hover:bg-accent transition-all font-medium text-sm">Dashboard</Link>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/cart" className="relative p-2.5 rounded-lg text-foreground/70 hover:text-primary hover:bg-accent transition-all">
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-border">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary text-sm font-semibold">{user.name[0]}</span>
              </div>
              <span className="text-sm font-medium text-foreground">{user.name}</span>
              <button onClick={logout} className="p-2 rounded-lg text-foreground/50 hover:text-destructive hover:bg-destructive/10 transition-all">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="px-5 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors">
              Login
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 rounded-lg text-foreground hover:bg-accent transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 flex flex-col gap-1 animate-fade-in">
          <Link to="/" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-foreground/80 hover:text-primary hover:bg-accent font-medium transition-all">Home</Link>
          <Link to="/products" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-foreground/80 hover:text-primary hover:bg-accent font-medium transition-all">Products</Link>
          <Link to="/cart" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-foreground/80 hover:text-primary hover:bg-accent font-medium flex items-center gap-2 transition-all">
            Cart {totalItems > 0 && <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">{totalItems}</span>}
          </Link>
          {isAdmin && (
            <Link to="/admin" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-foreground/80 hover:text-primary hover:bg-accent font-medium transition-all">Dashboard</Link>
          )}
          <div className="border-t border-border mt-2 pt-2">
            {user ? (
              <button onClick={() => { logout(); setMobileOpen(false); }} className="w-full py-2.5 px-3 rounded-lg text-left text-destructive hover:bg-destructive/10 font-medium transition-all">Logout</button>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block py-2.5 px-3 rounded-lg text-center bg-primary text-primary-foreground font-medium transition-all">Login</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
