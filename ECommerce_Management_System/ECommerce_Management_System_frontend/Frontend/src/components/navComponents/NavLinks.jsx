import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import {
  FaPlus,
  FaShoppingCart,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
} from "react-icons/fa";
import { AuthContext } from "../../context/Auth";

const NavLinks = () => {
  const { user, logout } = useContext(AuthContext);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
      isActive
        ? "bg-cyan-500 text-white shadow-lg"
        : "text-gray-700 hover:bg-cyan-100 hover:text-cyan-600"
    }`;

  return (
    <div className="flex items-center gap-5">

      {/* Products */}
      <NavLink to="/" className={linkStyle}>
        <FaShoppingCart />
        Products
      </NavLink>

    {user?.role !== "admin" && (

      
      <NavLink to="/cart" className={linkStyle}>
    <FaShoppingCart />
    Cart
</NavLink>
    )}  

      {/* Admin Only */}
      {user?.role === "admin" && (
        <NavLink to="/add-product" className={linkStyle}>
          <FaPlus />
          Add Product
        </NavLink>
      )}

      {/* Logged In */}
      {user ? (
        <div className="flex items-center gap-4">

          {/* Avatar */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-lg">
            {user.username.charAt(0).toUpperCase()}
          </div>

          {/* Username */}
          <span className="font-semibold text-gray-700">
            {user.username}
          </span>

          {/* Logout */}
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl shadow-md transition duration-300 hover:scale-105"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>
      ) : (
        <>
          <NavLink to="/login" className={linkStyle}>
            <FaSignInAlt />
            Login
          </NavLink>

          <NavLink to="/signup" className={linkStyle}>
            <FaUserPlus />
            Signup
          </NavLink>
        </>
      )}
    </div>
  );
};

export default NavLinks;