import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] transition-colors',
    secondary: 'border border-solid border-black/[.08] hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] transition-colors',
    outline: 'border border-zinc-300 hover:border-zinc-400 bg-transparent dark:border-zinc-700 dark:hover:border-zinc-600 transition-colors',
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
