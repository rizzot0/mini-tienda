import { useState, useRef } from 'react';
import { Upload, X, ShoppingBag, Shirt, Coffee, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

type ProductType = 'tshirt' | 'mug' | 'badge';

export const Customizer = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [productType, setProductType] = useState<ProductType>('tshirt');
  const [baseColor, setBaseColor] = useState<'white' | 'black'>('white');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConsult = () => {
    const typeLabel = productType === 'tshirt' ? 'Polera' : productType === 'mug' ? 'Taza' : 'Chapita';
    const message = `Hola! Diseñé un(a) ${typeLabel} color ${baseColor === 'white' ? 'blanco' : 'negro'} en la web y me gustaría cotizarlo.`;
    const whatsappUrl = `https://wa.me/56912345678?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Configuration for each product type
  const productConfig = {
    tshirt: {
      image: 'https://www.pngall.com/wp-content/uploads/2016/04/T-Shirt-PNG-Clipart.png',
      // Area de impresión centrada en el pecho
      containerClass: 'absolute top-[20%] left-0 right-0 mx-auto w-[38%] aspect-[3/4] flex items-center justify-center overflow-hidden',
      imageClass: 'object-contain w-full h-full',
    },
    mug: {
      image: 'https://www.pngall.com/wp-content/uploads/2016/04/Mug-PNG-HD.png', 
      // Area de impresión en el cuerpo de la taza (ajustado visualmente)
      containerClass: 'absolute top-[35%] left-[28%] w-[38%] h-[45%] flex items-center justify-center overflow-hidden mix-blend-multiply opacity-90 rotate-[-2deg] rounded-sm',
      imageClass: 'object-cover w-full h-full',
    },
    badge: {
      image: null, 
      // Area total de la chapita
      containerClass: 'absolute inset-0 w-full h-full rounded-full flex items-center justify-center overflow-hidden z-10',
      imageClass: 'object-cover w-full h-full',
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Personalizador Visual</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Elige tu producto, sube tu diseño y visualízalo</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Preview Area */}
        <div className="flex flex-col gap-6">
          {/* Product Type Selector */}
          <div className="flex justify-center gap-4 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl self-center">
            <button 
              onClick={() => setProductType('tshirt')}
              className={`p-3 rounded-lg flex flex-col items-center gap-2 text-sm font-medium transition-all ${productType === 'tshirt' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              <Shirt className="w-6 h-6" /> Polera
            </button>
            <button 
              onClick={() => setProductType('mug')}
              className={`p-3 rounded-lg flex flex-col items-center gap-2 text-sm font-medium transition-all ${productType === 'mug' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              <Coffee className="w-6 h-6" /> Taza
            </button>
            <button 
              onClick={() => setProductType('badge')}
              className={`p-3 rounded-lg flex flex-col items-center gap-2 text-sm font-medium transition-all ${productType === 'badge' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              <Circle className="w-6 h-6" /> Chapita
            </button>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 relative min-h-[500px] flex items-center justify-center overflow-hidden border border-gray-200 dark:border-gray-700 shadow-inner">
            <div className={`relative w-full max-w-md transition-all duration-500 ${productType === 'badge' ? 'max-w-[300px]' : ''}`}>
               
               {/* Base Product Layer */}
               {productType === 'badge' ? (
                 <div className={`w-full aspect-square rounded-full shadow-2xl relative overflow-hidden ${baseColor === 'black' ? 'bg-gray-900' : 'bg-white'}`}>
                    {/* Metallic Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent pointer-events-none z-20"></div>
                 </div>
               ) : (
                 <img 
                   src={productConfig[productType].image!} 
                   alt="Base Product" 
                   className={`w-full h-auto drop-shadow-xl transition-all duration-300 ${baseColor === 'black' ? 'brightness-[0.2] grayscale' : ''}`}
                 />
               )}

               {/* Design Overlay Layer */}
               {selectedImage && (
                 <div className={`${productConfig[productType].containerClass}`}>
                    <img 
                      src={selectedImage} 
                      alt="User Design" 
                      className={`${productConfig[productType].imageClass}`} 
                    />
                    {/* Optional: Guide border for user feedback */}
                    <div className="absolute inset-0 border border-dashed border-primary/20 pointer-events-none rounded-sm"></div>
                 </div>
               )}
            </div>

            {/* Color Controls (Only for Tshirt and Badge, Mugs are usually white base for sublimation) */}
            {productType !== 'mug' && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                 <button 
                   onClick={() => setBaseColor('white')}
                   className={`w-8 h-8 rounded-full border-2 ${baseColor === 'white' ? 'border-primary ring-2 ring-primary/30' : 'border-gray-300'} bg-white shadow-sm`}
                   title="Base Blanca"
                 />
                 <button 
                   onClick={() => setBaseColor('black')}
                   className={`w-8 h-8 rounded-full border-2 ${baseColor === 'black' ? 'border-primary ring-2 ring-primary/30' : 'border-gray-300'} bg-black shadow-sm`}
                   title="Base Negra"
                 />
              </div>
            )}
          </div>
        </div>

        {/* Controls Area (unchanged mostly) */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="font-bold text-lg mb-4 dark:text-white">1. Sube tu diseño</h3>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageUpload}
              />
              <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Haz clic para subir imagen</p>
              <p className="text-xs text-gray-400 mt-1">PNG o JPG</p>
            </div>
            {selectedImage && (
              <div className="mt-4 flex items-center justify-between bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                <span className="text-sm text-gray-600 dark:text-gray-300 truncate">Imagen cargada</span>
                <button onClick={() => setSelectedImage(null)} className="text-red-500 hover:text-red-700">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="font-bold text-lg mb-4 dark:text-white">2. Detalles</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Esta es una simulación visual. Ajustaremos el tamaño y posición final para asegurar la mejor calidad de impresión.
            </p>
            <button 
              onClick={handleConsult}
              disabled={!selectedImage}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                selectedImage 
                  ? 'bg-primary text-white hover:bg-secondary shadow-lg hover:shadow-primary/30' 
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              Cotizar este Diseño
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
