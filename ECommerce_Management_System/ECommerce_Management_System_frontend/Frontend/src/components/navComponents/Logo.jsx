import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const Logo = () => {
  return (
    <div className="flex items-center gap-3 cursor-pointer">
      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
        <FaShoppingCart className="text-white text-xl" />
      </div>

      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
          ShoppingHUB
        </h1>

        <p className="text-xs text-gray-500 tracking-widest">
          SHOP SMART • LIVE BETTER
        </p>
      </div>
    </div>
  );
};

export default Logo;