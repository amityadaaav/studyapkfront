import React from "react";
import { Link } from "react-router-dom";

const Button = ({ children, active, linkto }) => {
  return (
    <Link to={linkto}>
      <div
  className={`text-center text-[13px] sm:text-[16px] px-6 py-3 rounded-md font-bold 
  shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)] 
  ${active 
    ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white" 
    : "bg-gradient-to-r from-blue-700 via-indigo-800 to-gray-900 text-white"} 
  hover:scale-95 hover:opacity-90 transition-all duration-200`}
>
  {children}
</div>
    </Link>
  );
};

export default Button;