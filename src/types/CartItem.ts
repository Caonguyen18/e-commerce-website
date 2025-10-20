export type CartItem = {
  id: string;
  productId: string;
  quantity: number;
  description: string;
  stock: number;
  name?: string;
  price?: number;
  salePrice?: number;
  image?: string;
};

export type CartState = {
  items: CartItem[];
  loading: boolean;
  error: string | null;
};

export type CartInformation = {
  id: string;
  productId: string;
  quantity: number;
};
