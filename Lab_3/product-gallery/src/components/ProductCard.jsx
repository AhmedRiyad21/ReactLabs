import { Link } from 'react-router-dom';

function ProductCard({ product, onBuy }) {
  return (
    <div className="card bg-base-100 shadow-xl border border-gray-200 hover:scale-105 transition-transform duration-300">
      <figure className="px-10 pt-10 h-48 bg-white">
        <img src={product.image} alt={product.title} className="rounded-xl h-full object-contain" />
      </figure>
      <div className="card-body">
        <div className="flex justify-between items-start">
          <h2 className="card-title text-sm h-12 overflow-hidden">{product.title}</h2>
          <div className={`badge badge-sm md:badge-md p-3 whitespace-nowrap font-bold text-white shadow-sm 
            ${product.price > 100 ? 'badge-primary' : 'badge-success'}`}>
            {product.price > 100 ? 'Premium' : 'Best Seller'}
          </div>
        </div>
        
        <div className="flex justify-between mt-2">
          <span className="text-xs font-bold text-gray-400 uppercase">{product.category}</span>
          <span className={`text-xs font-bold ${product.stock > 0 ? 'text-info' : 'text-error'}`}>
            {product.stock > 0 ? `In Stock: ${product.stock}` : "Out of Stock"}
          </span>
        </div>

        <div className="card-actions justify-between items-center mt-4 gap-2">
          <span className="text-xl font-bold text-secondary">${product.price}</span>
          <div className="flex gap-2">
            <Link to={`/product/${product.id}`} className="btn btn-sm btn-outline">
              Details
            </Link>
            <button 
              onClick={() => onBuy(product.id)}
              disabled={product.stock === 0}
              className={`btn btn-sm ${product.stock === 0 ? 'btn-disabled' : 'btn-primary'}`}
            >
              {product.stock > 0 ? 'Buy Now' : 'Sold Out'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;