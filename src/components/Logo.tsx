import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-16 h-16" }) => {
  return (
    <img 
      src="https://i.ibb.co/bgxJ0P2Q/41880388-711994002466782-4659980322920726528-n-2026-04-02-16-40-11-remove-bg-io.png" 
      alt="Forever Young Clinics Logo" 
      className={`object-contain ${className}`}
      referrerPolicy="no-referrer"
    />
  );
};
