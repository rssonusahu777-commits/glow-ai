import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-rose-500 to-rose-400 text-white shadow-lg shadow-rose-200 hover:shadow-rose-300",
    secondary: "bg-white text-rose-600 border border-rose-100 shadow-sm hover:bg-rose-50",
    outline: "border-2 border-rose-500 text-rose-600 hover:bg-rose-50",
    ghost: "text-gray-600 hover:text-rose-500 hover:bg-rose-50/50"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};