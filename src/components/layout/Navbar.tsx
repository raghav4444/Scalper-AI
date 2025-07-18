import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Gamepad2, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../lib/utils';
import Logo from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Games', path: '/games' },
    { 
      name: 'Categories', 
      path: '#',
      dropdown: [
        { name: 'Action', path: '/games?category=action' },
        { name: 'Puzzle', path: '/games?category=puzzle' },
        { name: 'Strategy', path: '/games?category=strategy' },
        { name: 'Sports', path: '/games?category=sports' },
        { name: 'Arcade', path: '/games?category=arcade' },
      ]
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-gaming-dark/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      )}
    >
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Logo className="h-10 w-auto" />
            <span className="ml-2 text-xl font-bold text-white">AceGames</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.name} className="relative group">
                  <button className="flex items-center nav-link">
                    {link.name}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  <div className="absolute left-0 mt-2 w-48 rounded-lg bg-gray-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="block px-4 py-2 hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={isActive(link.path) ? 'nav-link-active' : 'nav-link'}
                >
                  {link.name}
                </Link>
              )
            ))}
          </nav>

          {/* Auth Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative group">
                <button className="btn bg-gaming-card hover:bg-gray-700 flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span className="max-w-[100px] truncate">{user.username}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute right-0 mt-2 w-48 rounded-lg bg-gray-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-700 rounded-t-lg">
                    Profile
                  </Link>
                  {user.isAdmin && (
                    <Link to="/admin" className="block px-4 py-2 hover:bg-gray-700">
                      Admin Dashboard
                    </Link>
                  )}
                  <button 
                    onClick={signOut} 
                    className="block w-full text-left px-4 py-2 hover:bg-gray-700 text-error-500 rounded-b-lg"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-outline">
                  Sign In
                </Link>
                <Link to="/register" className="btn-accent">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-gray-800 shadow-xl"
        >
          <div className="container py-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdown ? (
                  <div className="space-y-2">
                    <div className="font-medium text-lg">{link.name}</div>
                    <div className="pl-4 border-l-2 border-gray-700 space-y-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block hover:text-accent-500"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`block font-medium text-lg ${isActive(link.path) ? 'text-accent-500' : 'text-white'}`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Mobile Auth */}
            <div className="pt-4 border-t border-gray-700">
              {user ? (
                <div className="space-y-2">
                  <Link to="/profile" className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>My Profile</span>
                  </Link>
                  {user.isAdmin && (
                    <Link to="/admin" className="flex items-center space-x-2">
                      <Gamepad2 className="h-5 w-5" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}
                  <button 
                    onClick={signOut}
                    className="text-error-500"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2">
                  <Link to="/login" className="btn-outline w-full">
                    Sign In
                  </Link>
                  <Link to="/register" className="btn-accent w-full">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;