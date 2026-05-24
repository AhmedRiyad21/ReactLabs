import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, clearItemCompletely } from '../store/cartSlice';
import { reduceStockById, increaseStockById } from '../store/productsSlice';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const allProducts = useSelector((state) => state.products.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleIncrease = (item) => {
    const originalProduct = allProducts.find(p => p.id === item.id);
    if (originalProduct && originalProduct.stock > 0) {
      dispatch(addToCart(item));
      dispatch(reduceStockById(item.id));
    }
  };

  const handleDecrease = (item) => {
    dispatch(removeFromCart(item.id));
    dispatch(increaseStockById(item.id));
  };

  const handleRemoveCompletely = (item) => {
    dispatch(clearItemCompletely(item.id));
    for (let i = 0; i < item.quantity; i++) {
      dispatch(increaseStockById(item.id));
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16 bg-base-100 rounded-2xl shadow-xl border border-gray-200 p-6">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-black mb-2">Your Cart is Empty</h2>
        <p className="text-gray-400 text-sm mb-6">Looks like you haven't added any products to your cart yet.</p>
        <button onClick={() => navigate('/')} className="btn btn-primary btn-wide">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-base-100 p-6 rounded-2xl shadow-xl border border-gray-200">
      <h2 className="text-2xl font-black mb-6 text-primary">Shopping Cart ({cartItems.length})</h2>
      <div className="space-y-4">
        {cartItems.map((item) => {
          const originalProduct = allProducts.find(p => p.id === item.id);
          const currentStock = originalProduct ? originalProduct.stock : 0;

          return (
            <div key={item.id} className="flex items-center justify-between p-4 bg-base-200 rounded-xl shadow-sm border border-gray-700">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain bg-white p-2 rounded-lg" />
                <div>
                  <h4 className="font-bold text-sm max-w-xs md:max-w-sm truncate">{item.title}</h4>
                  <p className="text-secondary font-black text-sm">${item.price}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-base-100 p-1 rounded-lg border border-gray-600">
                  <button onClick={() => handleDecrease(item)} className="btn btn-xs btn-ghost font-bold">-</button>
                  <span className="text-sm font-bold px-2">{item.quantity}</span>
                  <button 
                    onClick={() => handleIncrease(item)} 
                    disabled={currentStock === 0}
                    className="btn btn-xs btn-ghost font-bold disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
                
                <button 
                  onClick={() => handleRemoveCompletely(item)}
                  className="btn btn-error btn-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}