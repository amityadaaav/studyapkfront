import React from 'react';
import { Link } from 'react-router-dom';
import chat from "../../assets/Logo/chat.png";
import { NavbarLinks } from '../../data/navbar-links';

const Navbars = () => {
  return (
    <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-blue-900 px-6">
      <div className="flex w-11/12 max-w-maxContent items-center justify-between py-3 mx-auto">
        
        {/* Logo + Brand */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img src={chat}  alt="Logo"  width={50}  height={50}  loading="lazy"   className="rounded-full shadow-md"/>
          <h1 className="text-2xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Study<span className="text-orange-400">Ocean</span>
          </h1>
        </div>

        {/* Navbar Links */}
        <ul className="hidden md:flex gap-x-6 text-gray-200 font-medium">
          {NavbarLinks.map((ele, ind) => (
            <li key={ind} className="hover:text-blue-400 transition cursor-pointer">
              <Link to={ele.path}>{ele.title}</Link>
            </li>
          ))}
        </ul>

        {/* Auth Buttons */}
        <div className="flex gap-4">
          <Link  to="/login" className="px-4 py-2 rounded-lg bg-transparent border border-blue-400 text-blue-400 hover:bg-blue-500 hover:text-white transition">
            Login
          </Link>
          <Link  to="/signup"  className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition" >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbars;
