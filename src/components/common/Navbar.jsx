import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Accueil', href: '#home' },
    { name: 'Cérémonies', href: '#ceremonies' },
    { name: 'Notre Histoire', href: '#story' },
    { name: 'Galerie', href: '#gallery' },
    { name: 'Programme', href: '#schedule' },
    { name: 'Lieux', href: '#location' },
    { name: 'RSVP', href: '#rsvp' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-gradient-to-r from-amber-50/98 via-white/98 to-rose-50/98 backdrop-blur-xl shadow-xl shadow-amber-100/50 py-3'
            : 'bg-gradient-to-r from-amber-100/60 via-rose-100/50 to-orange-100/60 backdrop-blur-md py-5'
        }`}
      >
        {/* Bordure décorative animée */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent"
          animate={{ opacity: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Initials - PLUS COLORÉ */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => scrollToSection('#home')}
            >
              <div className="relative">
                <motion.div 
                  className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl shadow-lg transition-all duration-300"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  animate={{
                    boxShadow: isScrolled 
                      ? '0 10px 30px rgba(217, 119, 6, 0.3)' 
                      : '0 5px 20px rgba(251, 191, 36, 0.4)',
                  }}
                >
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br transition-all duration-300 ${
                    isScrolled
                      ? 'from-amber-500 via-rose-500 to-orange-500'
                      : 'from-amber-400 via-rose-400 to-orange-400'
                  }`} />
                  <span className="relative z-10 text-white drop-shadow-md">C&M</span>
                </motion.div>
                
                {/* Icône cœur animée */}
                <motion.div 
                  className="absolute -top-1 -right-1 w-5 h-5"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <svg className={`w-full h-full drop-shadow-md ${isScrolled ? 'text-rose-500' : 'text-rose-400'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                  </svg>
                </motion.div>
              </div>
              
              <div className="hidden md:block">
                <p className={`text-sm font-medium tracking-wider transition-all duration-300 ${
                  isScrolled ? 'text-amber-800' : 'text-amber-900'
                }`} style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  15 Juin 2025
                </p>
              </div>
            </motion.div>

            {/* Desktop Menu - PLUS COLORÉ */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative text-sm font-semibold tracking-wide transition-all duration-300 group ${
                    isScrolled 
                      ? 'text-gray-800 hover:text-amber-600' 
                      : 'text-gray-900 hover:text-amber-700'
                  }`}
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 via-rose-500 to-orange-500 transition-all duration-300 group-hover:w-full shadow-sm shadow-amber-300" />
                  
                  {/* Petit point décoratif au hover */}
                  <motion.span
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button - PLUS COLORÉ */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`lg:hidden p-3 rounded-xl transition-all duration-300 shadow-md ${
                isScrolled 
                  ? 'bg-gradient-to-br from-amber-100 to-rose-100 text-amber-800 hover:from-amber-200 hover:to-rose-200' 
                  : 'bg-gradient-to-br from-amber-200 to-rose-200 text-amber-900 hover:from-amber-300 hover:to-rose-300'
              }`}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - PLUS COLORÉ */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop coloré */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-gradient-to-br from-amber-900/60 via-rose-900/60 to-orange-900/60 backdrop-blur-md z-40 lg:hidden"
            />

            {/* Menu Panel avec gradient */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 shadow-2xl z-50 lg:hidden overflow-y-auto"
            >
              {/* Bordure décorative */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-rose-400 to-orange-400" />

              {/* Close Button coloré */}
              <div className="flex justify-end p-6">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 hover:from-amber-200 hover:to-rose-200 transition-all shadow-md"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* Mobile Menu Items */}
              <nav className="px-6 pb-8">
                <div className="mb-8 text-center">
                  <div className="inline-flex items-center gap-2 mb-3">
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-2 rounded-full bg-amber-500" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} className="w-2 h-2 rounded-full bg-rose-500" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-2 h-2 rounded-full bg-orange-500" />
                  </div>
                  <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-rose-600 to-orange-600" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Menu
                  </h3>
                </div>

                <div className="space-y-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="block px-6 py-4 rounded-xl bg-gradient-to-r from-white/70 to-amber-50/70 hover:from-amber-100 hover:to-rose-100 text-gray-800 hover:text-amber-700 transition-all duration-300 group shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {item.name}
                        </span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Mobile Menu Footer coloré */}
                <div className="mt-12 pt-8 border-t border-amber-200">
                  <div className="text-center">
                    <p className="text-sm text-gray-700 mb-3 font-medium" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Célébrons ensemble
                    </p>
                    <div className="flex justify-center gap-4">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                        <svg className="w-10 h-10 text-rose-500 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;