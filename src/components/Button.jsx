import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    const variants = {
        primary: "bg-accent text-white hover:bg-blue-600 focus:ring-accent",
        secondary: "bg-secondary text-white hover:bg-slate-600 focus:ring-secondary",
        outline: "border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-500",
        ghost: "text-slate-600 hover:bg-slate-100 focus:ring-slate-500",
        danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
