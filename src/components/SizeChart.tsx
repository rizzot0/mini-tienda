import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SizeChartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeChart = ({ isOpen, onClose }: SizeChartProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Guía de Tallas</h3>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-lg border border-gray-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-900 font-semibold">
                    <tr>
                      <th className="px-6 py-3">Talla</th>
                      <th className="px-6 py-3">Ancho (A)</th>
                      <th className="px-6 py-3">Largo (B)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">S</td>
                      <td className="px-6 py-4">46 cm</td>
                      <td className="px-6 py-4">71 cm</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">M</td>
                      <td className="px-6 py-4">51 cm</td>
                      <td className="px-6 py-4">74 cm</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">L</td>
                      <td className="px-6 py-4">56 cm</td>
                      <td className="px-6 py-4">76 cm</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">XL</td>
                      <td className="px-6 py-4">61 cm</td>
                      <td className="px-6 py-4">79 cm</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 flex items-center gap-4 text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">
                <div className="w-16 h-20 border-2 border-dashed border-gray-300 relative flex items-center justify-center">
                    <div className="absolute top-0 bottom-0 left-1/2 border-l border-gray-400 h-full"></div>
                    <div className="absolute left-0 right-0 top-1/2 border-t border-gray-400 w-full"></div>
                </div>
                <p>
                  Medidas aproximadas. Te recomendamos medir una prenda tuya y compararla con la tabla.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
