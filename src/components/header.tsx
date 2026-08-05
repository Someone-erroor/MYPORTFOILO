"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {

  const [showSidebar, setShowSidebar] = useState(false);


  return (

    <header className="header-container">


      <div className="header-wrapper">


        {/* Logo */}


        <div className="logo-section">


          <div className="logo-box logodives"></div>



          <div>

            <h1 className="logo-text">

              RAVI KISHAN VARMA


              <span className="logo-role">

                <span>/</span> frontend developer

              </span>


            </h1>


          </div>


        </div>






        {/* Desktop Navbar */}


        <nav className="desktop-nav">


          <Link href="/">
            About me
          </Link>


          <Link href="/resume">
            Resume
          </Link>


          <Link href="/projets">
            Projects
          </Link>


          <Link href="/contacts">
            Contact
          </Link>


        </nav>






        {/* Mobile Button */}


        <button
          className="mobile-menu-button"
          onClick={() => setShowSidebar(true)}
        >


          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="30"
            width="30"
            fill="white"
            viewBox="0 -960 960 960"
          >

            <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>

          </svg>


        </button>






      </div>








      {/* Sidebar */}


      <div

        className={`sidebar ${
          showSidebar
          ? "sidebar-open"
          : ""
        }`}

      >



        <div className="sidebar-close">


          <button
            onClick={() => setShowSidebar(false)}
          >


            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="30"
              width="30"
              fill="white"
              viewBox="0 -960 960 960"
            >

            <path d="M256-181.91 181.91-256l224-224-224-224L256-778.09l224 224 224-224L778.09-704l-224 224 224 224L704-181.91l-224-224-224 224Z"/>

            </svg>


          </button>


        </div>






        <div className="sidebar-links">


          <Link 
          href="/"
          onClick={()=>setShowSidebar(false)}
          >
            About me
          </Link>



          <Link
          href="/resume"
          onClick={()=>setShowSidebar(false)}
          >
            Resume
          </Link>



          <Link
          href="/projets"
          onClick={()=>setShowSidebar(false)}
          >
            Projects
          </Link>



          <Link
          href="/contacts"
          onClick={()=>setShowSidebar(false)}
          >
            Contact
          </Link>



        </div>



      </div>



    </header>

  );
}