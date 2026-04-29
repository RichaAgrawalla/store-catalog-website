export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  image: string;
}

export interface SubCategory {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  slug: string;
  image: string;
}

export interface Product {
  id: string;
  categoryId: string;
  subCategoryId?: string;
  name: string;
  description: string;
  image: string;
}

export const DUMMY_CATEGORIES: Category[] = [
  {
    id: "1",
    name: "Plywood",
    description: "Standard premium grade MR and BWP grade plywood for interior and exterior.",
    slug: "plywood",
    image: "https://images.unsplash.com/photo-1542398514-6101c5ccbf0e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    name: "Architectural Glass",
    description: "Toughened, frosted, and tinted glass for beautiful transparent and translucent finishes.",
    slug: "architectural-glass",
    image: "https://images.unsplash.com/photo-1621379163273-0ebbfd08d96b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    name: "Hardware & Fittings",
    description: "High-end door handles, locks, and premium architectural hardware.",
    slug: "hardware-fittings",
    image: "https://images.unsplash.com/photo-1585472851221-a482cc2b88ea?auto=format&fit=crop&q=80&w=800"
  }
];

export const DUMMY_SUBCATEGORIES: SubCategory[] = [
  {
    id: "sc_1",
    categoryId: "1",
    name: "Commercial (MR) Plywood",
    description: "Moisture-resistant grade plywood for wardrobes and beds.",
    slug: "commercial-plywood",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc_2",
    categoryId: "1",
    name: "Marine (BWP) Plywood",
    description: "Boiling waterproof grade plywood for kitchens and bathrooms.",
    slug: "marine-plywood",
    image: "https://images.unsplash.com/photo-1518640165985-f5be870c538c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc_3",
    categoryId: "2",
    name: "Toughened Glass",
    description: "Impact-resistant glass for partitions and shower cubicles.",
    slug: "toughened-glass",
    image: "https://images.unsplash.com/photo-1621379163273-0ebbfd08d96b?auto=format&fit=crop&q=80&w=800"
  }
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: "101",
    categoryId: "1",
    subCategoryId: "sc_1",
    name: "Classic MR Plywood 18mm",
    description: "Highly durable moisture-resistant 18mm plywood ideal for bedroom wardrobes and beds.",
    image: "https://images.unsplash.com/photo-1542398514-6101c5ccbf0e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "102",
    categoryId: "1",
    subCategoryId: "sc_2",
    name: "Premium BWP Marine 19mm",
    description: "100% boiling waterproof plywood. First choice for modular kitchens.",
    image: "https://images.unsplash.com/photo-1518640165985-f5be870c538c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "103",
    categoryId: "2",
    subCategoryId: "sc_3",
    name: "Clear Toughened 12mm",
    description: "Crystal clear 12mm toughened glass perfect for frameless glass doors.",
    image: "https://images.unsplash.com/photo-1621379163273-0ebbfd08d96b?auto=format&fit=crop&q=80&w=600"
  },
  // Loose product without a subcategory
  {
    id: "104",
    categoryId: "3",
    subCategoryId: undefined,
    name: "Antique Brass Door Lock",
    description: "Heavy-duty brass door locking mechanism for main-door safety.",
    image: "https://images.unsplash.com/photo-1585472851221-a482cc2b88ea?auto=format&fit=crop&q=80&w=600"
  }
];
