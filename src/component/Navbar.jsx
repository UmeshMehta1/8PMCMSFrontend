import React from "react";
import "./navbar.css";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav>
      <a href="#">Home</a>
      <Link to={"/createblogs"}>Add Blog</Link>
    </nav>
  );
};

export default Navbar;
