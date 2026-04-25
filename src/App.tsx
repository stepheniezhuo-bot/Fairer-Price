/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  X, 
  ChevronDown,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FREQUENTLY_PURCHASED, PRODUCTS, type Product } from './constants';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('Organic Milk');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Dairy & Eggs']);
  const [cartCount, setCartCount] = useState(0);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const clearFilters = () => setSelectedCategories([]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h1 className="text-xl font-bold text-brand-blue sm:text-2xl">Fairer Price</h1>
          </div>

          <div className="flex-1 max-w-2xl relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-10 pr-10 focus:ring-2 focus:ring-brand-blue/20 transition-all text-sm sm:text-base outline-none"
              placeholder="Search products..."
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button className="relative p-2 hover:bg-slate-50 rounded-full transition-colors">
            <ShoppingCart className="w-6 h-6 text-slate-700" />
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6">
        {/* Frequently Purchased */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Frequently Purchased</h2>
            <div className="flex gap-2">
              <button className="p-1.5 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1.5 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {FREQUENTLY_PURCHASED.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -4 }}
                className="flex-shrink-0 w-80 bg-white border border-slate-100 rounded-xl p-4 flex gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-20 h-20 object-cover rounded-lg bg-slate-50"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 line-clamp-2">{product.name}</h3>
                    <p className="text-lg font-bold mt-1">${product.price.toFixed(2)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setCartCount(c => c + 1)}
                  className="self-center bg-brand-blue text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8 flex-shrink-0">
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                Filters
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Category</h4>
                  <div className="space-y-2">
                    {['Dairy & Eggs', 'Beverages', 'Pantry'].map(cat => (
                      <label key={cat} className="flex items-center justify-between cursor-pointer group">
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            checked={selectedCategories.includes(cat)}
                            onChange={() => toggleCategory(cat)}
                            className="w-4 h-4 rounded text-brand-blue border-slate-300 focus:ring-brand-blue"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-brand-blue transition-colors">{cat}</span>
                        </div>
                        <span className="text-xs text-slate-400 font-medium">{cat === 'Dairy & Eggs' ? '124' : cat === 'Beverages' ? '86' : '45'}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Price</h4>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                      <input type="text" placeholder="Min" className="w-full pl-6 pr-2 py-1.5 bg-slate-100 border-none rounded text-xs focus:ring-2 focus:ring-brand-blue/20 outline-none" />
                    </div>
                    <span className="text-slate-400">—</span>
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                      <input type="text" placeholder="Max" className="w-full pl-6 pr-2 py-1.5 bg-slate-100 border-none rounded text-xs focus:ring-2 focus:ring-brand-blue/20 outline-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Brand</h4>
                  <div className="space-y-2">
                    {['Nature\'s Best', 'Farm Fresh', 'Store Brand'].map(brand => (
                      <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded text-brand-blue border-slate-300 focus:ring-brand-blue" />
                        <span className="text-sm text-slate-700 group-hover:text-brand-blue transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Results for "{searchQuery}"</h2>
                <p className="text-slate-500 mt-1">Showing 24 products</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500">Sort by:</span>
                <div className="relative group cursor-pointer bg-slate-100 px-3 py-1.5 rounded-lg flex items-center gap-2">
                  <span className="font-medium">Relevance</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Active Filter Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <AnimatePresence>
                {selectedCategories.map(cat => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={cat} 
                    className="flex items-center gap-1.5 bg-brand-blue/10 text-brand-blue px-3 py-1.5 rounded-full text-xs font-bold"
                  >
                    <span>{cat}</span>
                    <button onClick={() => toggleCategory(cat)} className="hover:bg-brand-blue/20 rounded-full p-0.5 transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {selectedCategories.length > 0 && (
                <button 
                  onClick={clearFilters}
                  className="text-xs font-bold text-brand-blue hover:underline px-2 transition-all"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {PRODUCTS.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  className="group relative bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
                >
                  {/* Tag badge */}
                  {product.tag && (
                    <div className={`absolute top-3 left-3 z-10 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      product.tag === 'Organic' ? 'bg-indigo-100 text-indigo-700' : 
                      product.tag === 'Sale' ? 'bg-orange-100 text-orange-700' : 
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {product.tag}
                    </div>
                  )}

                  {/* Image container */}
                  <div className={`relative aspect-square overflow-hidden bg-slate-50 ${product.tag === 'Out of Stock' ? 'opacity-40 grayscale' : ''}`}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {product.tag === 'Out of Stock' && (
                      <div className="absolute inset-0 flex items-center justify-center font-bold text-slate-600 uppercase tracking-widest text-xs">
                        Out of Stock
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">{product.brand}</p>
                    <h3 className="text-sm font-medium text-slate-900 flex-1 leading-tight mb-2">{product.name}</h3>
                    
                    <div className="text-[11px] text-slate-400 font-medium mb-3">
                      {product.unit} • {product.unitPrice}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                        )}
                      </div>
                      <button 
                        disabled={product.tag === 'Out of Stock'}
                        onClick={() => setCartCount(c => c + 1)}
                        className={`p-2 rounded-full transition-all ${
                          product.tag === 'Out of Stock' 
                          ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                          : 'bg-brand-blue text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                        }`}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
