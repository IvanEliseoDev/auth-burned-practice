import { useState } from "react";
import { ProductForm } from "../../components/form/ProductForm";
import type { Product } from "../../interface/product.interface";
import { useAuthStore } from "../../auth/store/auth.store";
import { PRODUCTS_MOCK } from "../../mock/ProductMock"; // Asegúrate de que la ruta coincida
import { addProductAction, updateProductAction, deleteProductAction } from "../../actions/crud.product.actions";



export const AdminPage = () => {
  // Desestructuramos el objeto user que ahora contiene { username, role }
  const { user, logout } = useAuthStore();
  const isAdmin = user?.role === "admin";

  // Inicializamos el estado local con el Mock quemado
  const [products, setProducts] = useState<Product[]>(PRODUCTS_MOCK);
  
  const [search, setSearch] = useState("");
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Handlers que delegan la lógica a las acciones importadas
  const handleAddProduct = (newProd: Omit<Product, "id">) => {
    setProducts((prevProducts) => addProductAction(prevProducts, newProd));
  };

  const handleUpdateProduct = (id: string, updatedProd: Omit<Product, "id">) => {
    setProducts((prevProducts) => updateProductAction(prevProducts, id, updatedProd));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prevProducts) => deleteProductAction(prevProducts, id));
    setActiveMenuId(null);
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setActiveMenuId(null);
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-4 py-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-indigo-600">GestorProductos</h1>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
            Rol: {user?.role}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-600 hidden sm:inline">
            Hola, <strong className="text-slate-800 capitalize">{user?.username}</strong>
          </span>
          <button
            onClick={logout}
            className="text-sm bg-slate-100 hover:bg-red-50 hover:text-red-600 px-3 py-1.5 rounded-lg transition-colors font-medium"
          >
            Salir
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
        
        {/* Barra de Búsqueda e Inserción */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="w-full sm:w-72">
            <input
              type="text"
              placeholder="Buscar producto o categoría..."
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          {/* Restricción de UI por Rol */}
          {isAdmin && (
            <button
              onClick={openCreateModal}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>+ Agregar Producto</span>
            </button>
          )}
        </div>

        {/* Tabla Responsiva */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500 tracking-wider">
                  <th className="px-6 py-4">Producto</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4">Precio</th>
                  <th className="px-6 py-4">Vencimiento</th>
                  {isAdmin && <th className="px-6 py-4 text-right">Acciones</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={isAdmin ? 5 : 4} className="text-center py-8 text-slate-400">
                      No se encontraron productos.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-lg bg-slate-100 border"
                        />
                        <span className="font-medium text-slate-900">{product.name}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-medium">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        ${product.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{product.expiryDate}</td>
                      
                      {/* Acciones visibles solo para Administradores */}
                      {isAdmin && (
                        <td className="px-6 py-4 text-right relative">
                          <button
                            onClick={() =>
                              setActiveMenuId(activeMenuId === product.id ? null : product.id)
                            }
                            className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                            <span className="block w-1 h-1 bg-slate-600 rounded-full mb-0.5"></span>
                            <span className="block w-1 h-1 bg-slate-600 rounded-full mb-0.5"></span>
                            <span className="block w-1 h-1 bg-slate-600 rounded-full"></span>
                          </button>

                          {activeMenuId === product.id && (
                            <div className="absolute right-6 top-12 bg-white border border-slate-200 rounded-lg shadow-lg py-1 w-32 z-20 text-left">
                              <button
                                onClick={() => openEditModal(product)}
                                className="w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                              >
                                Editar
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="w-full px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                              >
                                Eliminar
                              </button>
                            </div>
                          )}
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Formulario Modal Pasándole las Funciones de Intersección */}
      {isModalOpen && (
        <ProductForm
          editingProduct={editingProduct}
          onClose={() => setIsModalOpen(false)}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
        />
      )}
    </div>
  );
};