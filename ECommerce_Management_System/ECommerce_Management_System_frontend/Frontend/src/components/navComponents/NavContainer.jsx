import React from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";

const NavContainer = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">
        <Logo />
        <NavLinks />
      </div>
    </nav>
  );
};

export default NavContainer;