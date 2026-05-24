import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-base-200">
      <h1 className="text-9xl font-black text-error">404</h1>
      <p className="text-2xl mt-4">Oops! Page not found.</p>
      <Link to="/" className="btn btn-primary mt-6">Back to Home</Link>
    </div>
  );
}