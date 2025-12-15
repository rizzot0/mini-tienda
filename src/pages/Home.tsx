import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Music, Tv, PenTool, Smile, ChevronRight, ChevronLeft } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { CustomerGallery } from '../components/CustomerGallery';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    title: "Personaliza tu estilo",
    subtitle: "Crea poleras únicas con tus diseños favoritos.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=2000&auto=format&fit=crop",
    cta: "Ver Catálogo",
    link: "/catalogo",
    color: "from-purple-600 to-blue-600"
  },
  {
    id: 2,
    title: "Música y Bandas",
    subtitle: "Viste tu pasión con el mejor merchandising.",
    image: "https://images.unsplash.com/photo-1470229722913-7ea9959fa055?q=80&w=2000&auto=format&fit=crop",
    cta: "Ver Música",
    link: "/catalogo", // Ideally filter by music
    color: "from-pink-600 to-red-600"
  },
  {
    id: 3,
    title: "Chapitas y Accesorios",
    subtitle: "Pequeños detalles que marcan la diferencia.",
    image: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=2000&auto=format&fit=crop",
    cta: "Ver Accesorios",
    link: "/catalogo",
    color: "from-yellow-500 to-orange-500"
  }
];

export const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProducts = products.slice(0, 3);

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="space-y-16 pb-16"
    >
      {/* Hero Carousel Section */}
      <section className="relative h-[600px] overflow-hidden bg-gray-900 text-white">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
             <div 
               className="absolute inset-0 bg-cover bg-center"
               style={{ backgroundImage: `url('${slides[currentSlide].image}')` }}
             />
             <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
          </motion.div>
        </AnimatePresence>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center z-10">
           <AnimatePresence mode='wait'>
             <motion.div
               key={currentSlide}
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -20, opacity: 0 }}
               transition={{ delay: 0.2, duration: 0.5 }}
               className="space-y-6"
             >
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
                  {slides[currentSlide].subtitle}
                </p>
                <Link 
                  to={slides[currentSlide].link}
                  className={`inline-flex items-center px-8 py-4 rounded-full font-bold text-lg bg-gradient-to-r ${slides[currentSlide].color} hover:brightness-110 transition-all shadow-lg hover:shadow-xl transform hover:scale-105`}
                >
                  {slides[currentSlide].cta} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
             </motion.div>
           </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm transition-colors z-20">
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm transition-colors z-20">
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${idx === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'}`}
            />
          ))}
        </div>
      </section>

      {/* Categories Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Explora nuestras categorías</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: Music, title: 'Música', desc: 'Rock, Pop, Indie', color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300' },
            { icon: Tv, title: 'Series y Anime', desc: 'Tus personajes', color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-300' },
            { icon: Smile, title: 'Accesorios', desc: 'Chapitas y Llaveros', color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-300' },
            { icon: PenTool, title: 'Personalizados', desc: 'Tu idea, tu diseño', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300' },
          ].map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className={`w-14 h-14 ${cat.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <cat.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold mb-1 dark:text-white">{cat.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold dark:text-white">Destacados</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Lo más pedido por nuestros clientes</p>
          </div>
          <Link to="/catalogo" className="text-primary font-semibold hover:text-secondary flex items-center">
            Ver todo <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* New Gallery Section */}
      <CustomerGallery />

      {/* Trust/Info */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-sm flex items-center justify-center mx-auto text-primary transition-colors duration-300">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="font-bold dark:text-white">Calidad Premium</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Materiales duraderos y estampados de alta definición.</p>
            </div>
            {/* Can add more trust items here */}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
