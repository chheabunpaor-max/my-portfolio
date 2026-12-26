import React, { use } from 'react'
import "../css/NavBar.css";
import { useState, useEffect } from 'react';

const NavBar = () => {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    }
  },[]);

  

return (


    <section className={`Header ${scrolled ? "scrolled" : "" }`}>

      <div className={`Container-Navbar ${scrolled ? "scrolled" : ""}`}>
        <h1>CB Chhea Bunpaor </h1>
        
        <nav className="Container-Link">
          <a className={`link ${scrolled ? "scrolled" : ""}`} href="#Home">Home</a>
          <a className={`link ${scrolled ? "scrolled" : ""}`} href="#About">About</a>
          <a className={`link ${scrolled ? "scrolled" : ""}`} href="#Skills">Skills</a>
          <a className={`link ${scrolled ? "scrolled" : ""}`} href="#Project">Project</a>
          <a className={`link ${scrolled ? "scrolled" : ""}`} href="#Contact">Contact</a>
        </nav>
      </div>

    </section>

  )
}

export default NavBar
