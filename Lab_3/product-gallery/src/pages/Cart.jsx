import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto text-center py-16 bg-base-100 rounded-2xl shadow-xl border border-gray-200 mt-10 p-6">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="text-2xl font-black text-base-content mb-2">Your Cart is Empty</h2>
      <p className="text-gray-400 text-sm mb-6">Looks like you haven't added any products to your cart yet.</p>
      <button onClick={() => navigate('/')} className="btn btn-primary btn-wide">
        Start Shopping Now
      </button>
    </div>
  );
}