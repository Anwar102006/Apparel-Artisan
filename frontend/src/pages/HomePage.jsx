import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import apiInstance from '../api/apiInstance';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await apiInstance.get('/products?limit=4');
        setFeaturedProducts(response.data.products);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col gap-12 py-8">
      {/* Hero Section */}
      <section className="bg-blue-600 rounded-3xl p-8 md:p-16 text-white text-center flex flex-col items-center gap-6 shadow-xl mx-4">
        <h1 className="text-4xl md:text-6xl font-black leading-tight max-w-3xl">
          Wear the Art of <span className="text-yellow-300">Independent</span> Creators
        </h1>
        <p className="text-lg md:text-xl text-blue-100 max-w-2xl">
          Apparel Artisan is a platform for unique, high-quality clothing designed by artists from around the world.
        </p>
        <Link 
          to="/products" 
          className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg"
        >
          Shop Collection
        </Link>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Recently Added</h2>
            <p className="text-gray-500">Explore our latest drops from top artists.</p>
          </div>
          <Link to="/products" className="text-blue-600 font-bold hover:underline mb-2">View All</Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl h-96 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Benefits */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
            <p className="text-gray-500">Global delivery with tracked shipping on every order.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-bold mb-2">Unique Designs</h3>
            <p className="text-gray-500">Every piece is a limited edition creation by a real artist.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
            <p className="text-gray-500">100% secure checkout with multiple payment options.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
