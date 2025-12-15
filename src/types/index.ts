export type Category = 'musica' | 'series' | 'personalizados' | 'accesorios';

export interface Product {
  id: string;
  name: string;
  description: string;
  price?: number; // Optional if we just want to show "Cotizar"
  category: Category;
  image: string;
  isNew?: boolean;
}
