export interface Product {
  id: string;
  name: string;
  price: number;
  salePrice: number;
  image: string;
  categoryIds: number[];
  description: string;
  stock: number;
  // createdAt: string;
  // updatedAt: string;
  // isNew: boolean;
  // isOnSale: boolean;
  // isPopular: boolean;
  // isBestSeller: boolean;
  rating: number;
  sold: number;
}

export type ProductState = {
  products: Product[];
  loading: boolean;
  error: string | null;
};
