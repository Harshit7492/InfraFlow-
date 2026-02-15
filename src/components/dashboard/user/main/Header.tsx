// components/Header.jsx
'use client';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { ThemeToggle } from '../ThemeToggle';
import { Menu, X, ArrowRight } from 'lucide-react'; // Lightweight icons

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
        { path: '#home', label: 'Home' },

    { path: '#services', label: 'Services' },
    { path: '#portfolio', label: 'Works' },
    { path: '#workflow', label: 'Pricing' },
    { path: '#about', label: 'About Us' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50  transition-all duration-300 ${
        isScrolled ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl shadow-sm h-16' : 'bg-transparent h-20'
      } border-b border-white dark:border-slate-800/50`}>
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1">
            <motion.div className="text-2xl font-bold">
              <span className="text-[#0066FF]">Tech</span>
              <span className="text-slate-900 dark:text-white">Flow</span>
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a key={link.label} href={link.path} className="text-slate-600 dark:text-slate-400 hover:text-[#0066FF] transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* <ThemeToggle /> */}
            <Link href="/user/request" className="hidden sm:block">
              <button className="px-5 py-2 bg-[#0066FF] text-white text-sm font-bold rounded-full hover:scale-105 transition-all shadow-lg shadow-blue-500/20">
                Get Started
              </button>
            </Link>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 z-[70] text-slate-900 dark:text-white"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[55] bg-white dark:bg-slate-950 flex flex-col justify-center p-8 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.label}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bold text-slate-900 dark:text-white hover:text-[#0066FF]"
                >
                  {link.label}
                </motion.a>
              ))}
              <hr className="border-slate-200 dark:border-slate-800" />
              <Link href="/user/request" onClick={() => setIsOpen(false)}>
                <button className="w-full py-4 bg-[#0066FF] text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                  Request Quote <ArrowRight size={20} />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;