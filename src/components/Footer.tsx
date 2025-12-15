import { Instagram, Facebook, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Heaven
            </h3>
            <p className="text-gray-400 text-sm">
              Personalización de poleras, gorros, tazas y más. 
              Creamos tus ideas y las hacemos realidad con la mejor calidad.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/catalogo" className="hover:text-primary transition-colors">Catálogo Completo</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Personalizados</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Música</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Series</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contáctanos</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span>+56 9 1234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Santiago, Chile (Envíos a todo el país)</span>
              </div>
              <div className="flex space-x-4 pt-2">
                <a href="#" className="hover:text-primary transition-colors"><Instagram className="h-6 w-6" /></a>
                <a href="#" className="hover:text-primary transition-colors"><Facebook className="h-6 w-6" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Heaven. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
