import type { Product } from "../../interface/product.interface";

// Acción para agregar un producto
export const addProductAction = (
  products: Product[],
  newProd: Omit<Product, "id">
): Product[] => {
  const productWithId: Product = {
    ...newProd,
    id: crypto.randomUUID(),
  };
  return [...products, productWithId];
};

// Acción para actualizar un producto existente
export const updateProductAction = (
  products: Product[],
  id: string,
  updatedProd: Omit<Product, "id">
): Product[] => {
  return products.map((p) => (p.id === id ? { ...updatedProd, id } : p));
};

// Acción para eliminar un producto
export const deleteProductAction = (
  products: Product[],
  id: string
): Product[] => {
  return products.filter((p) => p.id !== id);
};