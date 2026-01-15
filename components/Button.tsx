import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  withArrow?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  withArrow = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 rounded-sm";
  
  const variants = {
    primary: "bg-stone-900 text-white hover:bg-primary hover:shadow-lg",
    outline: "border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white",
    white: "bg-white text-stone-900 hover:bg-stone-100 shadow-md"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {withArrow && <ArrowRight size={16} className="ml-2" />}
    </button>
  );
};

export default Button;