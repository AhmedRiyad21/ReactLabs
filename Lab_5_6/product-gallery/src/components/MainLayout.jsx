import { Link, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import useThemeStore from '../store/useThemeStore';
import { useLanguage } from '../context/LanguageContext';
import Footer from './Footer';

export default function MainLayout() {
  const { theme, toggleTheme } = useThemeStore();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const { language, toggleLanguage } = useLanguage();

  return (
    <div data-theme={theme === 'light' ? 'light' : 'dark'} className="min-h-screen flex flex-col transition-colors duration-300">
      {/* Navbar مفرود بالكامل في سطر واحد */}
      <div className="navbar bg-base-100 shadow-lg px-4 md:px-12 fixed top-0 left-0 w-full z-50 flex justify-between items-center h-16">
        <div className="flex-none">
          <Link to="/" className="btn btn-ghost text-xl font-bold text-primary whitespace-nowrap">
            {language === 'en' ? 'Welcome 🛍️' : 'مرحباً 🛍️'}
          </Link>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/" className="btn btn-ghost btn-sm font-bold whitespace-nowrap">Home</Link>
          <Link to="/cart" className="btn btn-ghost btn-sm font-bold relative whitespace-nowrap">
            Cart <span className="badge badge-secondary badge-sm ml-1">{cartItems.length}</span>
          </Link>
          <Link to="/register" className="btn btn-ghost btn-sm font-bold whitespace-nowrap">Register</Link>
          <button onClick={toggleTheme} className="btn btn-sm btn-outline min-w-[85px] whitespace-nowrap">
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <button onClick={toggleLanguage} className="btn btn-sm btn-accent font-bold min-w-[85px] whitespace-nowrap">
            {language === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </div>

      <main className="flex-grow pt-24 pb-12 px-6 container mx-auto">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}