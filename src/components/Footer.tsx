import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background mt-16">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">S</span>
            </div>
            <span className="font-bold text-lg">Swastik Handloom</span>
          </div>
          <p className="text-background/60 text-sm leading-relaxed">
            Bringing the finest handwoven textiles from India's master artisans to your doorstep. Every thread tells a story.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-base mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2.5">
            <Link to="/" className="text-sm text-background/60 hover:text-primary transition-colors">Home</Link>
            <Link to="/products" className="text-sm text-background/60 hover:text-primary transition-colors">Products</Link>
            <Link to="/cart" className="text-sm text-background/60 hover:text-primary transition-colors">Cart</Link>
            <Link to="/login" className="text-sm text-background/60 hover:text-primary transition-colors">Login</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-base mb-4">Contact Us</h4>
          <div className="flex flex-col gap-3">
            <p className="text-sm text-background/60 flex items-center gap-2"><Mail size={14} className="text-primary" /> hello@swastikhandloom.com</p>
            <p className="text-sm text-background/60 flex items-center gap-2"><Phone size={14} className="text-primary" /> +91 98765 43210</p>
            <p className="text-sm text-background/60 flex items-center gap-2"><MapPin size={14} className="text-primary" /> Varanasi, Uttar Pradesh, India</p>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 mt-10 pt-6 text-center">
        <p className="text-sm text-background/40">© 2026 Swastik Handloom. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
