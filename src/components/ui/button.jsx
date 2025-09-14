import React from "react";

export function Button({ children, className = "", onClick, ...props }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center px-4 py-2 bg-blue-700 text-white font-semibold rounded hover:bg-blue-600 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
