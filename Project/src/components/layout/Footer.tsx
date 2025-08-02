import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Twitch, Youtube } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center">
              <Logo className="h-8 w-auto" />
              <span className="ml-2 text-xl font-bold">AceGames</span>
            </Link>
            <p className="mt-4 text-gray-400">
              The ultimate destination for free online gaming. Play the latest games and classics without any cost or downloads.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitch">
                <Twitch className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Games Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Games</h4>
            <ul className="space-y-2">
              <li><Link to="/games?category=action" className="text-gray-400 hover:text-white">Action Games</Link></li>
              <li><Link to="/games?category=puzzle" className="text-gray-400 hover:text-white">Puzzle Games</Link></li>
              <li><Link to="/games?category=strategy" className="text-gray-400 hover:text-white">Strategy Games</Link></li>
              <li><Link to="/games?category=sports" className="text-gray-400 hover:text-white">Sports Games</Link></li>
              <li><Link to="/games?category=arcade" className="text-gray-400 hover:text-white">Arcade Games</Link></li>
              <li><Link to="/games?category=racing" className="text-gray-400 hover:text-white">Racing Games</Link></li>
            </ul>
          </div>

          {/* Site Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-white">Careers</Link></li>
              <li><Link to="/support" className="text-gray-400 hover:text-white">Support</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/terms" className="text-gray-400 hover:text-white">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="text-gray-400 hover:text-white">Cookie Policy</Link></li>
              <li><Link to="/licenses" className="text-gray-400 hover:text-white">Licenses</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} AceGames. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <p className="text-gray-500 text-sm">
              Designed with ❤️ for gamers everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;