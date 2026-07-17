"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav id="home" className="navbar">
      <h1 className="london-times">
        LONDON TIMES
      </h1>

      <div
        className="menu-button"
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className="nav-links">
        <li className="nav-item">
          <a href="#hero">HOME</a>
        </li>

        <li className="nav-item">
          <a href="#archives">THE ARCHIVES</a>
        </li>

        <li className="nav-item">
          <a href="#chapters">CHAPTERS</a>
        </li>

        <li className="nav-item">
          <a href="#authors">ABOUT THE AUTHORS</a>
        </li>
      </ul>
      {open && (

<div className="mobile-menu">

<a href="#home">
HOME
</a>

<a href="#archives">
THE ARCHIVES
</a>

<a href="#chapters">
CHAPTERS
</a>

<a href="#authors">
ABOUT THE AUTHORS
</a>

</div>

)}
    </nav>
  );
}