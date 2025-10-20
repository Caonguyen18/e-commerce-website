export type Banner = { id: number; image: string; link: string };

export type BannerState = {
  banners: Banner[];
  loading: boolean;
  error: string | null;
};
