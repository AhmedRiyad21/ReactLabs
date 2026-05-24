import { useParams, useNavigate } from 'react-router-dom';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="max-w-xl mx-auto bg-base-100 p-8 rounded-2xl shadow-xl border border-gray-700 text-center mt-12">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary text-3xl mb-4 shadow-inner">
        📦
      </div>
      
      <h1 className="text-xl font-bold text-base-content mb-2">Product Information</h1>
      <p className="text-xs text-gray-400 mb-6 uppercase tracking-wider">System Router Verification</p>
      
      <div className="alert alert-info shadow-sm rounded-xl py-4 justify-center bg-blue-950/40 border border-blue-800 text-info">
        <span className="font-medium text-sm">
          Fetching detailed data for Product ID: <strong className="text-lg text-white font-black underline ml-1">{id}</strong>
        </span>
      </div>

      <button onClick={() => navigate('/')} className="btn btn-primary btn-block md:btn-wide mt-8">
        Back to Home
      </button>
    </div>
  );
}