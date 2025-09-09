import React from 'react';

const Button = ({ children, onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 font-semibold rounded-full shadow-md transition duration-300 transform hover:scale-105 ${className}`}
  >
    {children}
  </button>
);

export default Button;