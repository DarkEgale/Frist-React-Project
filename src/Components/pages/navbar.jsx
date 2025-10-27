import React, { useEffect, useState } from "react";

function Navbar() {
  const [checked, setChecked] = useState(false);

  const toggleCheckbox = () => setChecked(!checked);

  useEffect(() => {
    const handleScroll = () => {
      const navLinks = document.querySelectorAll(".nav_links a");
      const scroll = window.scrollY;

      navLinks.forEach((link) => {
        const sectionId = link.getAttribute("href")?.substring(1);
        const section = document.getElementById(sectionId);

        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (scroll >= top && scroll <= bottom) {
          navLinks.forEach((l) => l.classList.remove("active"));
          link.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <input
        type="checkbox"
        id="check"
        checked={checked}
        onChange={toggleCheckbox}
      />
      <label htmlFor="check" className="checkbtn">
        ☰
      </label>

      <ul>
        <li onClick={() => setChecked(false)} className="nav_links">
          <a href="#home">Home</a>
        </li>
        <li onClick={() => setChecked(false)} className="nav_links">
          <a href="#about">About</a>
        </li>
        <li onClick={() => setChecked(false)} className="nav_links">
          <a href="#project">Projects</a>
        </li>
        <li onClick={() => setChecked(false)} className="nav_links">
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
