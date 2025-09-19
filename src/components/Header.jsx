import React from "react";

const Header = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <nav>
        <span className="text-blue-600/100 dark:text-sky-400/100">L</span>OKE
      </nav>
      <ul className="flex space-x-4">
        <li className="hover:text-gray-400">
          <a href="#">Home</a>
        </li>
        <li className="hover:text-gray-400">
          <a href="#">About</a>
        </li>
        <li className="hover:text-gray-400">
          <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
