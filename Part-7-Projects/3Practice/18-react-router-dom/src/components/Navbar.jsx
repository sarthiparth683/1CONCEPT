import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="nav">
      <h3>Sarthi</h3>
      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/product">Product</Link>
        <Link to="/test1">Test1</Link>
        <Link to="/test2">Test2</Link>
        <Link to="/test3">Test3</Link>
        <Link to="/test4">Test4</Link>
      </div>
    </div>
  );
};

export default Navbar;
  