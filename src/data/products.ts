export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export const categories = [
  "Sarees",
  "Bedsheets",
  "Curtains",
  "Towels",
  "Dupattas",
  "Table Linen",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Banarasi Silk Saree",
    description: "Exquisite handwoven Banarasi silk saree with intricate gold zari work. Perfect for weddings and festive occasions. Each piece takes artisans weeks to complete.",
    price: 4999,
    category: "Sarees",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    stock: 12,
  },
  {
    id: "2",
    name: "Cotton Handloom Bedsheet",
    description: "Premium quality 100% cotton handloom bedsheet with traditional block print design. Soft, breathable, and perfect for all seasons.",
    price: 1299,
    category: "Bedsheets",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    stock: 25,
  },
  {
    id: "3",
    name: "Ikat Print Curtains",
    description: "Beautiful handwoven ikat print curtains made from organic cotton. Adds a touch of tradition and elegance to any room.",
    price: 1899,
    category: "Curtains",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80",
    stock: 18,
  },
  {
    id: "4",
    name: "Organic Cotton Towel Set",
    description: "Set of 4 plush organic cotton towels with handloom borders. Highly absorbent and gentle on the skin.",
    price: 899,
    category: "Towels",
    image: "https://images.unsplash.com/photo-1616627561950-9f746e330187?w=600&q=80",
    stock: 30,
  },
  {
    id: "5",
    name: "Chanderi Silk Dupatta",
    description: "Lightweight Chanderi silk dupatta with delicate hand-embroidered motifs. A timeless accessory for any outfit.",
    price: 1599,
    category: "Dupattas",
    image: "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=600&q=80",
    stock: 20,
  },
  {
    id: "6",
    name: "Hand Block Print Table Runner",
    description: "Elegant hand block printed table runner using natural dyes. Handcrafted by skilled artisans from Jaipur.",
    price: 699,
    category: "Table Linen",
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&q=80",
    stock: 15,
  },
  {
    id: "7",
    name: "Kanjivaram Silk Saree",
    description: "Authentic Kanjivaram silk saree with temple border design. Known for its durability and lustrous sheen.",
    price: 7999,
    category: "Sarees",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
    stock: 8,
  },
  {
    id: "8",
    name: "Jamdani Cotton Bedsheet",
    description: "Luxurious Jamdani weave cotton bedsheet with floral patterns. A masterpiece of Bengal's weaving heritage.",
    price: 2499,
    category: "Bedsheets",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80",
    stock: 10,
  },
];
