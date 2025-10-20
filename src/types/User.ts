export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  avatar?: string;
};

export type UserState = {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
};
