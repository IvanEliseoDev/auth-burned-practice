import type { Product } from "../interface/product.interface";

export const PRODUCTS_MOCK: Product[] = [
  {
    id: "1",
    name: "Leche Semidescremada 1L",
    price: 1.50,
    category: "Lácteos",
    expiryDate: "2026-06-15",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=150&auto=format&fit=crop&q=60"
  },
  {
    id: "2",
    name: "Pan Integral de Caja",
    price: 2.10,
    category: "Panadería",
    expiryDate: "2026-05-30",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&auto=format&fit=crop&q=60"
  },
  {
    id: "3",
    name: "Cereal de Hojuelas de Maíz",
    price: 3.80,
    category: "Abarrotes",
    expiryDate: "2027-01-10",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=150&auto=format&fit=crop&q=60"
  }
];