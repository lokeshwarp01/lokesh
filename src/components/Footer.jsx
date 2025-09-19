import React from "react";

const Footer = () => {
  return (
    <div className="flex justify-center items-center p-4 bg-gray-800 text-white ">
      <h1>&copy; {new Date().getFullYear()} LOKE</h1>
    </div>
  );
};

export default Footer;
