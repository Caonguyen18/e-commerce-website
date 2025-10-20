import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchProducts } from "../features/product/productSlice";
import type { Product } from "../types/Product";
import { removeVietnameseTones } from "../utils/removeVietnameseTones";
import ProductCard from "../components/ProductCard";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  SlidersHorizontal,
  Package,
  TrendingUp,
  Star,
  DollarSign,
  ArrowUpDown,
  X,
} from "lucide-react";

const FilteredProductsPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector((state) => state.product);
  const { categories } = useAppSelector((state) => state.categories);

  const keyword = searchParams.get("q")?.toLowerCase() || "";
  const categoryId = searchParams.get("category");
  const [sortOption, setSortOption] = useState("default");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const filteredProducts = products.filter((product) => {
    const matchKeyword = keyword
      ? removeVietnameseTones(product.name.toLowerCase()).includes(
          removeVietnameseTones(keyword)
        ) ||
        removeVietnameseTones(product.description.toLowerCase()).includes(
          removeVietnameseTones(keyword)
        )
      : true;

    const matchCategory = categoryId
      ? Array.isArray(product.categoryIds)
        ? product.categoryIds.includes(Number(categoryId))
        : product.categoryIds === Number(categoryId)
      : selectedCategories.length > 0
      ? Array.isArray(product.categoryIds)
        ? product.categoryIds.some((id) =>
            selectedCategories.includes(id.toString())
          )
        : selectedCategories.includes(product.categoryIds.toString())
      : true;

    const matchPrice =
      product.salePrice >= priceRange[0] && product.salePrice <= priceRange[1];

    return matchKeyword && matchCategory && matchPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price_asc") return a.salePrice - b.salePrice;
    if (sortOption === "price_desc") return b.salePrice - a.salePrice;
    if (sortOption === "sold_desc") return b.sold - a.sold;
    if (sortOption === "rating_desc") return b.rating - a.rating;
    return 0;
  });

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 10000000]);
    setSortOption("default");
  };

  const formatPrice = (price: number) =>
    price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  const getSortOptionLabel = (option: string) => {
    switch (option) {
      case "price_asc":
        return "Giá tăng dần";
      case "price_desc":
        return "Giá giảm dần";
      case "sold_desc":
        return "Bán chạy nhất";
      case "rating_desc":
        return "Đánh giá cao";
      default:
        return "Mặc định";
    }
  };

  const getSortOptionIcon = (option: string) => {
    switch (option) {
      case "price_asc":
        return <DollarSign className="w-4 h-4" />;
      case "price_desc":
        return <DollarSign className="w-4 h-4" />;
      case "sold_desc":
        return <TrendingUp className="w-4 h-4" />;
      case "rating_desc":
        return <Star className="w-4 h-4" />;
      default:
        return <ArrowUpDown className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            {categoryId ? (
              <>
                <Link
                  to="/products"
                  className="hover:text-blue-600 transition-colors"
                >
                  Sản phẩm
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">
                  {categories.find((c) => c.id === categoryId)?.name}
                </span>
              </>
            ) : keyword ? (
              <>
                <Link
                  to="/products"
                  className="hover:text-blue-600 transition-colors"
                >
                  Sản phẩm
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">
                  Tìm kiếm: "{keyword}"
                </span>
              </>
            ) : (
              <span className="text-gray-900 font-medium">Tất cả sản phẩm</span>
            )}
          </div>
        </nav>

        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {categoryId
                  ? categories.find((c) => c.id === categoryId)?.name
                  : keyword
                  ? `Kết quả tìm kiếm: "${keyword}"`
                  : "Tất cả sản phẩm"}
              </h1>
              <p className="text-gray-600">
                {sortedProducts.length} sản phẩm được tìm thấy
                {keyword && ` cho từ khóa "${keyword}"`}
              </p>
            </div>

            {/* Search and Filter Controls */}
            <div className="flex items-center gap-4">
              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === "grid"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === "list"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  showFilters
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                <Filter className="w-4 h-4" />
                Bộ lọc
              </button>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 px-4 pr-10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 cursor-pointer"
                >
                  <option value="default">Sắp xếp</option>
                  <option value="price_asc">Giá tăng dần</option>
                  <option value="price_desc">Giá giảm dần</option>
                  <option value="sold_desc">Bán chạy nhất</option>
                  <option value="rating_desc">Đánh giá cao</option>
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  {getSortOptionIcon(sortOption)}
                </div>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategories.length > 0 ||
            priceRange[1] < 10000000 ||
            sortOption !== "default") && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">
                  Bộ lọc đang áp dụng:
                </span>
                {selectedCategories.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    {selectedCategories.map((catId) => {
                      const category = categories.find(
                        (c) => c.id.toString() === catId
                      );
                      return (
                        <span
                          key={catId}
                          className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {category?.name}
                          <button
                            onClick={() =>
                              setSelectedCategories((prev) =>
                                prev.filter((id) => id !== catId)
                              )
                            }
                            className="ml-1 hover:text-blue-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}
                {priceRange[1] < 10000000 && (
                  <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Giá: {formatPrice(priceRange[0])} -{" "}
                    {formatPrice(priceRange[1])}
                    <button
                      onClick={() => setPriceRange([0, 10000000])}
                      className="ml-1 hover:text-green-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {sortOption !== "default" && (
                  <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {getSortOptionLabel(sortOption)}
                    <button
                      onClick={() => setSortOption("default")}
                      className="ml-1 hover:text-purple-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="text-red-600 hover:text-red-700 text-sm font-medium underline"
                >
                  Xóa tất cả
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Filters Sidebar */}
        {showFilters && (
          <div className="lg:hidden mb-6">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-blue-600" />
                  Bộ lọc
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filters */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Danh mục</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category.id}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(
                          category.id.toString()
                        )}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories((prev) => [
                              ...prev,
                              category.id.toString(),
                            ]);
                          } else {
                            setSelectedCategories((prev) =>
                              prev.filter((id) => id !== category.id.toString())
                            );
                          }
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        {category.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Khoảng giá</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Từ"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      placeholder="Đến"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-blue-600" />
                Bộ lọc
              </h3>

              {/* Category Filters */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-4">Danh mục</h4>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label
                      key={category.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(
                          category.id.toString()
                        )}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories((prev) => [
                              ...prev,
                              category.id.toString(),
                            ]);
                          } else {
                            setSelectedCategories((prev) =>
                              prev.filter((id) => id !== category.id.toString())
                            );
                          }
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-4">Khoảng giá</h4>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <input
                      type="number"
                      placeholder="Giá từ"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Giá đến"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    Hiện tại: {formatPrice(priceRange[0])} -{" "}
                    {formatPrice(priceRange[1])}
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategories.length > 0 || priceRange[1] < 10000000) && (
                <button
                  onClick={clearFilters}
                  className="w-full bg-red-50 text-red-600 py-2 px-4 rounded-lg font-medium hover:bg-red-100 transition-colors"
                >
                  Xóa bộ lọc
                </button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-lg text-gray-600 font-medium">
                    Đang tải sản phẩm...
                  </p>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-12 h-12 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Đã xảy ra lỗi
                </h3>
                <p className="text-red-500 mb-6">{error}</p>
                <button
                  onClick={() => dispatch(fetchProducts())}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Thử lại
                </button>
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Không tìm thấy sản phẩm
                </h3>
                <p className="text-gray-600 mb-6">
                  {keyword
                    ? `Không có sản phẩm nào phù hợp với từ khóa "${keyword}"`
                    : "Không có sản phẩm nào phù hợp với bộ lọc hiện tại"}
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {sortedProducts.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Results Summary */}
            {sortedProducts.length > 0 && (
              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Hiển thị {sortedProducts.length} sản phẩm
                  {keyword && ` cho từ khóa "${keyword}"`}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilteredProductsPage;
