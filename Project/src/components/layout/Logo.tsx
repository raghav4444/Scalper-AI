import React from 'react';
import { Gamepad2 } from 'lucide-react';

interface LogoProps {
  className?: string;
}

const Logo = ({ className = 'h-8 w-8' }: LogoProps) => {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-accent-600 blur-sm rounded-full animate-pulse-glow"></div>
      <div className={`relative flex items-center justify-center bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-full ${className}`}>
        <Gamepad2 className="h-5 w-5" />
      </div>
    </div>
  );
};

export default Logo;