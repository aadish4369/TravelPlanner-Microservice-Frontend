import React from 'react';

const Container = ({ 
  children, 
  className = '',
  maxWidth = 'max-w-3xl',
  ...props 
}) => {
  return (
    <div 
      className={`w-full ${maxWidth} mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
