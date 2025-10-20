import { Link } from "react-router-dom";

const PromotionalBanners = () => {
  return (
    <>
      {" "}
      {/* Promotional Banners */}
      <div className="container mx-auto px-4 my-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/promotion/giam-gia-soc"
            className="block group relative rounded-lg overflow-hidden shadow-md transform transition-transform duration-300 hover:scale-105"
          >
            <img
              loading="lazy"
              src="/img/promo-banner-1.jpg"
              alt="Giảm giá sốc"
              className="w-full h-48 object-cover object-center"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <p className="text-white text-2xl font-bold text-center">
                Giảm Giá Sốc Đến 50%!
              </p>
            </div>
          </Link>
          <Link
            to="/promotion/mien-phi-van-chuyen"
            className="block group relative rounded-lg overflow-hidden shadow-md transform transition-transform duration-300 hover:scale-105"
          >
            <img
              loading="lazy"
              src="/img/promo-banner-2.jpg"
              alt="Miễn phí vận chuyển"
              className="w-full h-48 object-cover object-center"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <p className="text-white text-2xl font-bold text-center">
                Miễn Phí Vận Chuyển Toàn Quốc
              </p>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default PromotionalBanners;
