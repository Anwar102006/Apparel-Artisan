import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';
import apiInstance from '../api/apiInstance';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await apiInstance.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, selectedSize }));
    navigate('/cart');
  };

  if (loading) return <div className="p-20 text-center font-bold">Loading product details...</div>;
  if (!product) return <div className="p-20 text-center text-red-500 font-bold">Product not found.</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        {/* Image Section */}
        <div className="md:w-1/2 rounded-2xl overflow-hidden aspect-square bg-gray-100">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <nav className="text-sm text-gray-500 mb-4 flex gap-2">
            <span className="cursor-pointer hover:text-blue-600" onClick={() => navigate('/')}>Home</span>
            <span>/</span>
            <span className="cursor-pointer hover:text-blue-600" onClick={() => navigate('/products')}>Products</span>
            <span>/</span>
            <span className="font-bold text-gray-800">{product.category}</span>
          </nav>

          <h1 className="text-4xl font-black text-gray-900 mb-2">{product.name}</h1>
          <p className="text-blue-600 text-3xl font-black mb-6">${product.price.toFixed(2)}</p>
          
          <div className="prose text-gray-600 mb-8 max-w-none">
            <p>{product.description}</p>
          </div>

          <div className="space-y-6 mb-8">
            {/* Size Selector */}
            <div>
              <p className="font-bold text-sm uppercase tracking-wider text-gray-500 mb-3">Select Size</p>
              <div className="flex gap-2">
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 w-12 border-2 rounded-xl font-bold transition flex items-center justify-center ${
                      selectedSize === size 
                      ? 'border-blue-600 bg-blue-50 text-blue-600' 
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <p className="font-bold text-sm uppercase tracking-wider text-gray-500 mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button 
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="p-3 hover:bg-gray-100 transition"
                  >-</button>
                  <span className="px-5 font-bold">{qty}</span>
                  <button 
                    onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                    className="p-3 hover:bg-gray-100 transition"
                  >+</button>
                </div>
                {product.countInStock < 10 && product.countInStock > 0 && (
                  <span className="text-red-500 text-sm font-bold">Only {product.countInStock} left!</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-auto">
            <button 
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
              className={`flex-grow py-4 rounded-xl font-bold text-lg shadow-lg transition flex items-center justify-center gap-3 ${
                product.countInStock === 0 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200 active:scale-95'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
