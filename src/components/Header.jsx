import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/order-food.png";

const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="header-logo">
          <Link to="/" className="logo-link">
            <img src={Logo} alt="Besh Qozon Logo" />
            <span>Besh Qozon</span>
          </Link>

          <nav className="header-menu">
            <Link to="/">Bosh sahifa</Link>
            <Link to="/comments">Izohlar</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
