import { Link, Outlet } from 'react-router-dom';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-base-300 flex flex-col">
      <div className="navbar bg-base-100 shadow-lg px-4 lg:px-20 fixed top-0 z-50">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">MyStore</Link>
        </div>
        <div className="flex-none gap-4">
          <Link to="/" className="btn btn-ghost font-bold">Home</Link>
          <Link to="/cart" className="btn btn-ghost font-bold relative">
            Cart
          </Link>
        </div>
      </div>

      <main className="flex-grow pt-28 pb-12 px-6 container mx-auto">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}