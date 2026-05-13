import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Journal', path: '/' },
    { name: 'Archive', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-divider bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12 h-20">
        <div className="flex items-center">
          <Link to="/" className="text-xl font-medium tracking-tight uppercase">
            Modern Journal
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-10 text-[11px] font-light text-ink-muted uppercase tracking-[0.2em]">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                to={item.path}
                className={`transition-colors hover:text-ink pb-1 border-b ${
                  location.pathname === item.path ? 'border-ink text-ink' : 'border-transparent'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <button className="text-ink transition-colors hover:opacity-50">
            <Search size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-500 hover:text-black transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-gray-100"
          >
            <div className="space-y-1 px-4 pb-3 pt-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-4 text-base font-medium ${
                    location.pathname === item.path ? 'text-black' : 'text-gray-500'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center px-3 py-4 border-t border-gray-50">
                <Search size={20} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search posts..."
                  className="w-full bg-transparent outline-none text-sm"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
