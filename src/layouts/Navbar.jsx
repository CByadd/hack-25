import React, { useState } from "react";
import './../styles/navbar.css';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo"><img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1739075423/ggg-removebg-preview_xldvus.png" alt="logo" /></div>
      <ul className={isOpen ? "nav-links open" : "nav-links"}>
        {/* <span><img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1727022425/Portfolio/Square_nu8fft.jpg" alt="logo" /> </span> */}
      </ul>
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>
    </nav>
  );
};

export default Navbar;
