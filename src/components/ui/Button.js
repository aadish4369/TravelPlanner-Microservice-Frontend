import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-[#c14646] text-white hover:bg-[#a83838] transition-colors shadow-md hover:shadow-lg',
    secondary: 'bg-[#ddd1c9] text-gray-800 hover:bg-[#c9beb6] transition-colors border border-[#c9beb6]',
    outline: 'border-2 border-[#c14646] text-[#c14646] hover:bg-[#c14646] hover:text-white bg-transparent transition-colors',
  };
  
  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-12 px-5',
    lg: 'h-14 px-6 text-lg',
  };
  
  return (
    <button 
      className={`flex items-center justify-center rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
