import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Bell,
  Search,
  ShoppingBag,
  Menu,
  X,
  Heart,
  Phone,
  Mail,
  ChevronDown
} from "lucide-react";
import { useAppSelector } from "../store/hooks";
import CartIcon from "./CartIcon";

const Header = () => {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const [keyword, setKeyword] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (keyword.trim()) {
      setKeyword("");
      navigate(`/products?q=${encodeURIComponent(keyword.trim())}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-xs text-gray-600">
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/about"
                className="flex items-center space-x-1 hover:text-indigo-600 transition-colors duration-200"
              >
                <Phone className="w-3 h-3" />
                <span>Hotline: 1900-1234</span>
              </Link>
              <Link
                to="/support"
                className="flex items-center space-x-1 hover:text-indigo-600 transition-colors duration-200"
              >
                <Mail className="w-3 h-3" />
                <span>support@anchor.com</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  to={currentUser ? "/profile" : "/login"}
                  className="flex items-center space-x-1 hover:text-indigo-600 transition-colors duration-200"
                >
                  <User className="w-3 h-3" />
                  <span>{currentUser ? currentUser.name : "Đăng nhập"}</span>
                </Link>

                <Link
                  to="/wishlist"
                  className="flex items-center space-x-1 hover:text-indigo-600 transition-colors duration-200"
                >
                  <Heart className="w-3 h-3" />
                  <span>Yêu thích</span>
                </Link>

                <Link
                  to="/notifications"
                  className="flex items-center space-x-1 hover:text-indigo-600 transition-colors duration-200"
                >
                  <Bell className="w-3 h-3" />
                  <span>Thông báo</span>
                </Link>
              </div>

              <div className="relative">
                <select className="appearance-none bg-transparent border-none text-xs focus:outline-none focus:ring-0 cursor-pointer pr-6">
                  <option value="vi">🇻🇳 VN</option>
                  <option value="en">🇺🇸 EN</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Anchor
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Shopping Center</p>
              </div>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-grow max-w-2xl mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyPress={handleKeyPress}
                type="text"
                placeholder="Tìm kiếm sản phẩm, thương hiệu..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
              <button
                onClick={handleSearch}
                className="absolute inset-y-0 right-0 px-6 bg-indigo-600 text-white rounded-r-full hover:bg-indigo-700 transition-colors duration-200 flex items-center justify-center"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search - Mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              <Search className="h-5 w-5 text-gray-600" />
            </button>

            {/* User Menu */}
            <div className="relative group">
              <Link
                to={currentUser ? "/profile" : "/login"}
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  {currentUser ? currentUser.name : "Đăng nhập"}
                </span>
              </Link>
            </div>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              <Heart className="h-6 w-6 text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              <CartIcon />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyPress={handleKeyPress}
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                onClick={handleSearch}
                className="absolute inset-y-0 right-0 px-4 bg-indigo-600 text-white rounded-r-full hover:bg-indigo-700 transition-colors duration-200"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 py-3 text-sm font-medium text-gray-700">
            <Link
              to="/"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Trang chủ
            </Link>
            <Link
              to="/products"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Sản phẩm
            </Link>
            <Link
              to="/categories"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Danh mục
            </Link>
            <Link
              to="/promotions"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Khuyến mãi
            </Link>
            <Link
              to="/about"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Về chúng tôi
            </Link>
            <Link
              to="/contact"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Liên hệ
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
