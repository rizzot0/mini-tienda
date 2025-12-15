import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { ShoppingCart, ArrowLeft, Ruler, Share2, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductCard } from '../components/ProductCard';
import { SizeChart } from '../components/SizeChart';
import { useCart } from '../context/CartContext';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const { addItem } = useCart();
  
  const product = products.find(p => p.id === id);
  
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .sort(() => 0.5 - Math.random()) 
    .slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 dark:text-white">
        <h2 className="text-2xl font-bold mb-2">Producto no encontrado</h2>
        <p className="text-gray-500 mb-6">El producto que buscas no existe o fue eliminado.</p>
        <button onClick={() => navigate('/catalogo')} className="text-primary font-medium hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Volver al catálogo
        </button>
      </div>
    );
  }

  const isApparel = ['musica', 'series', 'personalizados'].includes(product.category);

  const handleAddToCart = () => {
    if (isApparel && !selectedSize) {
      alert('Por favor selecciona una talla');
      return;
    }
    addItem(product, selectedSize || undefined);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <button 
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Product Image */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-3xl overflow-hidden relative shadow-sm border border-gray-100 dark:border-gray-800"
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
          {product.isNew && (
            <span className="absolute top-6 left-6 bg-primary text-white font-bold px-4 py-2 rounded-full shadow-lg">
              NUEVO
            </span>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-8"
        >
          <div>
            <span className="text-primary font-bold uppercase tracking-wide text-sm">
              {product.category === 'accesorios' ? 'Accesorio' : 'Ropa / Estampados'}
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              ${product.price?.toLocaleString('es-CL')}
            </p>
          </div>

          <div className="prose prose-gray dark:prose-invert">
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{product.description}</p>
          </div>

          {/* Size Selector for Apparel */}
          {isApparel && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-semibold text-gray-900 dark:text-white">Selecciona tu talla:</label>
                <button 
                   onClick={() => setShowSizeChart(true)}
                   className="flex items-center gap-2 text-primary hover:text-secondary transition-colors text-sm font-medium"
                 >
                   <Ruler className="w-4 h-4" />
                   Guía de tallas
                 </button>
              </div>
              <div className="flex gap-3">
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg font-bold border-2 transition-all ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-white shadow-lg shadow-primary/30'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-primary dark:hover:bg-gray-200 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform active:scale-95"
            >
              <ShoppingCart className="w-5 h-5" />
              Agregar al Carrito
            </button>
            
            <button 
              className="px-4 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              title="Compartir"
            >
              <Share2 className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-sm text-blue-700 dark:text-blue-300 space-y-2">
            <p>🚚 <strong>Envíos a todo Chile:</strong> Por pagar vía Starken o Chilexpress.</p>
            <p>⚡ <strong>Tiempo de producción:</strong> 2 a 3 días hábiles.</p>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">También te podría gustar</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <SizeChart isOpen={showSizeChart} onClose={() => setShowSizeChart(false)} />
    </motion.div>
  );
};