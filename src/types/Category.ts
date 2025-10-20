export type Category = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
};

export type CategoryState = {
  categories: Category[];
  loading: boolean;
  error: string | null;
};
