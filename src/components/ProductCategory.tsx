import { useAppSelector, useAppDispatch } from "../store/hooks";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCategories } from "../features/product/categoriesSlice";
import type { Category } from "../types/Category";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Package,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const ProductCategory = () => {
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector(
    (state) => state.categories
  );
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const checkScrollButtons = () => {
    const container = scrollRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      checkScrollButtons();
      container.addEventListener("scroll", checkScrollButtons);
      window.addEventListener("resize", checkScrollButtons);

      return () => {
        container.removeEventListener("scroll", checkScrollButtons);
        window.removeEventListener("resize", checkScrollButtons);
      };
    }
  }, [categories]);

  const scrollLeft = () => {
    const container = scrollRef.current;
    if (container) {
      container.scrollBy({
        left: -container.clientWidth * 0.8,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    const container = scrollRef.current;
    if (container) {
      container.scrollBy({
        left: container.clientWidth * 0.8,
        behavior: "smooth",
      });
    }
  };

  const CategoryCardSkeleton = () => (
    <div className="flex-none w-64 bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="w-full h-40 bg-gradient-to-br from-gray-200 to-gray-300" />
      <div className="p-4">
        <div className="h-4 bg-gray-200 rounded mb-2" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
      </div>
    </div>
  );

  const CategoryCard = ({ category }: { category: Category }) => (
    <Link
      to={`/products?category=${category.id}`}
      className="group flex-none w-64 bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
    >
      {/* Image Container */}
      <div className="relative w-full h-40 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Sparkle Effect */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
            <Sparkles className="w-4 h-4 text-blue-600" />
          </div>
        </div>

        {/* Product Count Badge */}
        <div className="absolute bottom-3 left-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-gray-700 shadow-lg">
            <Package className="w-3 h-3 inline mr-1" />
            {Math.floor(Math.random() * 50) + 10} sản phẩm
          </div>
        </div>

        {/* Image */}
        <img
          loading="lazy"
          src={category.imageUrl}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/img/default-img.png";
          }}
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
            {category.name}
          </h3>
          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" />
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          Khám phá các sản phẩm {category.name.toLowerCase()} chất lượng cao với
          giá tốt nhất
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <TrendingUp className="w-3 h-3" />
            <span>Phổ biến</span>
          </div>

          <div className="text-xs text-blue-600 font-medium group-hover:text-blue-700">
            Xem tất cả →
          </div>
        </div>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-all duration-300 pointer-events-none" />
    </Link>
  );

  if (error) {
    return (
      <div className="py-16">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Không thể tải danh mục
          </h3>
          <p className="text-red-500 mb-6">{error}</p>
          <button
            onClick={() => dispatch(fetchCategories())}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Khám phá danh mục
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chọn từ các danh mục đa dạng với hàng nghìn sản phẩm chất lượng cao
          </p>
        </div>

        {/* Categories Container */}
        <div className="relative">
          {/* Left Scroll Button */}
          {canScrollLeft && (
            <button
              onClick={scrollLeft}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg p-3 rounded-full hover:bg-white hover:shadow-xl transition-all duration-200 group"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
            </button>
          )}

          {/* Right Scroll Button */}
          {canScrollRight && (
            <button
              onClick={scrollRight}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg p-3 rounded-full hover:bg-white hover:shadow-xl transition-all duration-200 group"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
            </button>
          )}

          {/* Scroll Container */}
          <div
            ref={scrollRef}
            className="overflow-x-auto scroll-smooth scrollbar-hide px-4"
            style={{
              scrollBehavior: "smooth",
              touchAction: "pan-x",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div className="flex gap-6 w-max select-none py-4">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <CategoryCardSkeleton key={i} />
                ))
              ) : categories.length === 0 ? (
                <div className="flex items-center justify-center w-full py-16">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Package className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Không có danh mục
                    </h3>
                    <p className="text-gray-600">
                      Hiện tại chưa có danh mục sản phẩm nào.
                    </p>
                  </div>
                </div>
              ) : (
                categories.map((category) => (
                  <CategoryCard
                    key={category.id || category.name}
                    category={category}
                  />
                ))
              )}
            </div>
          </div>

          {/* Scroll Indicator */}
          {categories.length > 0 && (
            <div className="flex justify-center mt-8">
              <div className="flex gap-2">
                {Array.from({ length: Math.ceil(categories.length / 4) }).map(
                  (_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-gray-300 transition-colors duration-200"
                    />
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* View All Categories Button */}
        {categories.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Package className="w-5 h-5" />
              Xem tất cả danh mục
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductCategory;
