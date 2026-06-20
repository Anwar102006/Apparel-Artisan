import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addItem(product));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
      <Link to={`/products/${product._id}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-200">
          <img 
            src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          {product.countInStock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-bold shadow">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{product.name}</h3>
            <span className="text-blue-600 font-bold">${product.price.toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-500 mb-4 line-clamp-2 h-10">{product.description}</p>
          <div className="flex items-center justify-between mt-auto">
            <span className="inline-block bg-gray-100 px-2 py-1 rounded text-xs font-semibold text-gray-600">
              {product.category}
            </span>
            <button 
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
              className={`p-2 rounded-full transition ${
                product.countInStock === 0 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
