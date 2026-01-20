
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CheckoutForm from './components/CheckoutForm';
import SuccessScreen from './components/SuccessScreen';
import { PRODUCTS } from './constants';
import { Product, Category } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'checkout' | 'success'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<Category | 'Tous'>('Tous');

  const filteredProducts = useMemo(() => {
    if (filter === 'Tous') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === filter);
  }, [filter]);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHome = () => {
    setCurrentPage('home');
    setSelectedProduct(null);
  };

  const handlePaymentSuccess = () => {
    setCurrentPage('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-pink-200">
      <Header onHome={handleHome} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {currentPage === 'home' && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-pink-400 to-pink-600 p-12 mb-12 shadow-2xl shadow-pink-100">
              <div className="relative z-10 max-w-2xl">
                <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-widest uppercase">
                  Vente Flash de Printemps
                </span>
                <h2 className="text-4xl sm:text-6xl font-display font-bold text-white mb-6 leading-tight">
                  L'élégance à prix <span className="italic underline decoration-pink-300">irrésistible</span>.
                </h2>
                <p className="text-pink-50 text-lg mb-8 opacity-90 font-light">
                  Découvrez notre collection exclusive : peluches Stitch, bijoux dorés, coques de luxe et les derniers iPhones à moitié prix. Tout à moins de 10€ (hors promotions spéciales).
                </p>
                <div className="flex gap-4">
                  <button onClick={() => setFilter('Bijoux')} className="bg-white text-pink-600 px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-pink-50 transition-all transform hover:-translate-y-1">
                    Voir les Bijoux
                  </button>
                  <button onClick={() => setFilter('iPhone')} className="bg-pink-800/40 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">
                    Offres iPhone
                  </button>
                </div>
              </div>
              {/* Abstract decorative elements */}
              <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
                 <img src="https://picsum.photos/seed/luxury/800/800" className="w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Decor" />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-10 overflow-x-auto pb-4 scrollbar-hide">
              {['Tous', 'Stitch', 'Bijoux', 'Coques', 'Montres', 'iPhone'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat as any)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                    filter === cat 
                      ? 'bg-pink-500 text-white shadow-lg shadow-pink-200 ring-4 ring-pink-100' 
                      : 'bg-white text-gray-500 hover:bg-pink-50 hover:text-pink-500 border border-pink-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={handleProductSelect} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">Aucun produit trouvé dans cette catégorie.</p>
              </div>
            )}
          </div>
        )}

        {currentPage === 'checkout' && selectedProduct && (
          <div className="animate-fade-in pt-4">
            <button 
                onClick={handleHome}
                className="mb-8 flex items-center gap-2 text-pink-500 font-bold hover:text-pink-600 group"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Retour à la galerie
            </button>
            <CheckoutForm product={selectedProduct} onSuccess={handlePaymentSuccess} />
          </div>
        )}

        {currentPage === 'success' && (
          <SuccessScreen onReset={handleHome} />
        )}
      </main>

      <footer className="mt-20 border-t border-pink-100 pt-10 pb-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-800 mb-4">Rose Luxe</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-8">
            La destination numéro 1 pour les accessoires de mode et cadeaux magiques à prix réduits. Livraison express garantie.
          </p>
          <div className="flex justify-center gap-6 mb-8 text-pink-400">
             <span className="cursor-pointer hover:text-pink-600 transition-colors">Instagram</span>
             <span className="cursor-pointer hover:text-pink-600 transition-colors">TikTok</span>
             <span className="cursor-pointer hover:text-pink-600 transition-colors">Facebook</span>
          </div>
          <p className="text-xs text-gray-400">
            © 2024 Rose Luxe - Tous droits réservés. Service client disponible 24/7.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
