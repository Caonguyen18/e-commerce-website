import { useEffect, useState } from "react";
import { useSwipeable } from "react-swipeable";
import bannerApi from "../api/bannerApi";
import useCarousel from "../hooks/useCarousel";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Sparkles,
  Image as ImageIcon
} from "lucide-react";

const BannerComponent = () => {
  const [bannerImages, setBannerImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetchedBannerImages = (await bannerApi.getAll()).map(
          (banner) => banner.image
        );
        setBannerImages(fetchedBannerImages);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setError("Không thể tải banner");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const {
    currentIndex,
    goToPrevious,
    goToNext,
    goToIndex,
    setIsHovered,
    isPlaying,
    togglePlayPause
  } = useCarousel({
    itemCount: bannerImages.length,
    autoplayInterval: 5000,
    pauseOnHover: true,
  });

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      goToNext();
    },
    onSwipedRight: () => {
      goToPrevious();
    },
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  if (isLoading) {
    return (
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div className="absolute inset-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full animate-ping opacity-20"></div>
          </div>
          <p className="text-lg text-gray-600 font-medium">Đang tải banner...</p>
        </div>
      </div>
    );
  }

  if (error || bannerImages.length === 0) {
    return (
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <ImageIcon className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {error || "Không có banner"}
          </h3>
          <p className="text-gray-600 mb-6">
            {error || "Hiện tại chưa có banner nào để hiển thị."}
          </p>
          {error && (
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Thử lại
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden select-none group">
      <div
        {...swipeHandlers}
        className="w-full h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Banner Images with Fade Transition */}
        <div className="relative w-full h-full">
          {bannerImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentIndex
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
                }`}
            >
              <img
                loading={index === 0 ? "eager" : "lazy"}
                src={image || "/img/default-banner.jpg"}
                alt={`Banner ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/img/default-banner.jpg";
                }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-6">
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 drop-shadow-lg">
                    Khám phá sản phẩm mới
                  </h2>
                  <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto drop-shadow-md">
                    Khám phá bộ sưu tập mới nhất với những sản phẩm chất lượng cao
                  </p>
                  <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-lg">
                    Mua sắm ngay
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-4 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 shadow-lg hover:shadow-xl"
          aria-label="Previous banner"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-4 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 shadow-lg hover:shadow-xl"
          aria-label="Next banner"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlayPause}
          className="absolute top-4 right-4 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5" />
          )}
        </button>

        {/* Banner Counter */}
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white px-3 py-2 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {currentIndex + 1} / {bannerImages.length}
        </div>

        {/* Dots Navigation */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {bannerImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToIndex(idx)}
              className={`w-4 h-4 rounded-full transition-all duration-300 transform hover:scale-125 ${idx === currentIndex
                  ? "bg-white scale-125 shadow-lg"
                  : "bg-white/50 hover:bg-white/75"
                }`}
              aria-label={`Go to banner ${idx + 1}`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-linear shadow-lg"
            style={{
              width: `${((currentIndex + 1) / bannerImages.length) * 100}%`
            }}
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Left Decoration */}
          <div className="absolute top-8 left-8 w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-4 group-hover:translate-x-0" />

          {/* Top Right Decoration */}
          <div className="absolute top-12 right-12 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 delay-100" />

          {/* Bottom Left Decoration */}
          <div className="absolute bottom-16 left-16 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-2 group-hover:translate-x-0 delay-200" />

          {/* Bottom Right Decoration */}
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0 delay-300" />
        </div>
      </div>
    </div>
  );
};

export default BannerComponent;
