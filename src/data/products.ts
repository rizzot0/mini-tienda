import type { Product } from '../types';

// Base de productos reales y variados
const baseProducts: Product[] = [
  // MÚSICA
  {
    id: 'm1',
    name: 'Polera Metallica - Master of Puppets',
    description: 'Polera 100% algodón con estampado de alta calidad del álbum Master of Puppets.',
    category: 'musica',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop',
    price: 15000,
  },
  {
    id: 'm2',
    name: 'Polerón Pink Floyd - Dark Side',
    description: 'Polerón canguro cómodo y abrigador con el clásico prisma de Pink Floyd.',
    category: 'musica',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    price: 25000,
  },
  {
    id: 'm3',
    name: 'Polera Nirvana - Smiley',
    description: 'Clásica polera negra con el logo amarillo de Nirvana.',
    category: 'musica',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=800&auto=format&fit=crop',
    price: 15000,
  },
  {
    id: 'm4',
    name: 'Gorra AC/DC',
    description: 'Gorra negra bordada con el logo de AC/DC.',
    category: 'musica',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop',
    price: 8000,
  },

  // SERIES Y ANIME
  {
    id: 's1',
    name: 'Taza One Piece - Luffy',
    description: 'Taza de cerámica de 320cc con diseño exclusivo de Monkey D. Luffy.',
    category: 'series',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=800&auto=format&fit=crop',
    price: 5000,
  },
  {
    id: 's2',
    name: 'Polera Demon Slayer - Tanjiro',
    description: 'Estampado full color de Tanjiro Kamado.',
    category: 'series',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
    price: 15000,
  },
  {
    id: 's3',
    name: 'Chapitas Stranger Things Pack',
    description: 'Set de 4 chapitas de 5.5cm con diseños de Hawkins.',
    category: 'series',
    image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=800&auto=format&fit=crop',
    price: 3000,
  },
  {
    id: 's4',
    name: 'Polerón Attack on Titan',
    description: 'Legión de Reconocimiento, alas de la libertad en la espalda.',
    category: 'series',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    price: 26000,
  },

  // ACCESORIOS Y CHAPITAS (Categoría nueva enfocada)
  {
    id: 'a1',
    name: 'Chapita Personalizada 5.5cm',
    description: 'Chapita metálica con alfiler, envíanos tu foto.',
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=800&auto=format&fit=crop',
    price: 1000,
  },
  {
    id: 'a2',
    name: 'Llavero Destapador Personalizado',
    description: 'Llavero que también sirve para abrir botellas.',
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=800&auto=format&fit=crop',
    price: 1500,
  },
  {
    id: 'a3',
    name: 'Pack 10 Chapitas K-Pop',
    description: 'Surtido de bandas: BTS, Blackpink, Stray Kids.',
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=800&auto=format&fit=crop',
    price: 8000,
  },

  // PERSONALIZADOS
  {
    id: 'p1',
    name: 'Gorra Trucker Personalizada',
    description: 'Gorra tipo trucker con tu logo o diseño favorito estampado.',
    category: 'personalizados',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop',
    price: 8000,
  },
  {
    id: 'p2',
    name: 'Polera Corporativa / Pyme',
    description: 'Poleras por mayor para tu empresa con logo en pecho y espalda.',
    category: 'personalizados',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    isNew: true,
  },
];

// Generador de productos adicionales para rellenar el catálogo hasta ~100
const generateMoreProducts = (): Product[] => {
  const categories: ('musica' | 'series' | 'accesorios' | 'personalizados')[] = ['musica', 'series', 'accesorios'];
  const generated: Product[] = [];
  
  const subjects = {
    musica: ['Arctic Monkeys', 'The Beatles', 'Iron Maiden', 'Bad Bunny', 'Dua Lipa', 'Queen', 'Radiohead'],
    series: ['Naruto', 'Dragon Ball', 'Friends', 'The Office', 'Pokemon', 'Marvel', 'Star Wars'],
    accesorios: ['Chapita', 'Llavero', 'Parche', 'Sticker']
  };

  for (let i = 1; i <= 80; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const subjectList = subjects[category as keyof typeof subjects] || [];
    const subject = subjectList[Math.floor(Math.random() * subjectList.length)];
    
    let name = '';
    let price = 0;
    let image = '';

    if (category === 'accesorios') {
      name = `Chapita ${subject} Diseño #${i}`;
      price = 1000;
      image = 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=800&auto=format&fit=crop';
    } else if (category === 'musica') {
      name = `Polera ${subject} Tour ${2000 + i}`;
      price = 15000;
      image = 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=800&auto=format&fit=crop';
    } else {
      name = `Polerón ${subject} Fan Edition`;
      price = 25000;
      image = 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop';
    }

    generated.push({
      id: `gen-${i}`,
      name,
      description: `Producto de alta calidad inspirado en ${subject}. Disponible en todas las tallas.`,
      category,
      image,
      price
    });
  }

  return generated;
};

export const products: Product[] = [...baseProducts, ...generateMoreProducts()];