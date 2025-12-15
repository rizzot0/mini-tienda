import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const clientPhotos = [
  { id: 1, url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop', caption: 'Poleras corporativas entregadas!' },
  { id: 2, url: 'https://images.unsplash.com/photo-1529139574466-a302c27e3844?q=80&w=400&auto=format&fit=crop', caption: 'Cliente feliz con su polerón' },
  { id: 3, url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format&fit=crop', caption: 'Chapitas para evento' },
  { id: 4, url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=400&auto=format&fit=crop', caption: 'Diseño personalizado anime' },
];

export const CustomerGallery = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Clientes Felices</h2>
          <p className="text-gray-500 mt-2 flex items-center justify-center gap-2">
            Síguenos en Instagram para ver más trabajos <Instagram className="w-4 h-4" />
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {clientPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group aspect-square overflow-hidden rounded-xl bg-gray-100"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <p className="text-white text-center text-sm font-medium">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
