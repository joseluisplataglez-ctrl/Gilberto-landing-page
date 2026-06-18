import React, { useState, useEffect } from "react";
import { Contact, Menu } from "lucide-react";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
import Home from './components/Home'
import Aboutus from './components/Aboutus';
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Locations from "./components/Locations";
import { library } from '@fortawesome/fontawesome-svg-core';
import { faHouse, faEnvelope, faUserPen, faUserAstronaut,
  faTooth, faBullseye,faEye, faTrophy,faHospital, faClock,
faEarthAmericas, faPhoneVolume } from '@fortawesome/free-solid-svg-icons'; // Import specific solid icons
import { faTwitter, faFacebook, faCloudversify } from '@fortawesome/free-brands-svg-icons'; // Import specific brand icons

library.add(faEarthAmericas,faPhoneVolume,
  faHouse, faTrophy, faEnvelope,faUserPen,
  faClock, faHospital, faTooth, faTwitter, 
  faUserAstronaut, faBullseye, faEye, faFacebook, faCloudversify); // Add icons to the library

function App() {
  const [count, setCount] = useState(0);
  const [activeLink, setActiveLink] = useState("/");
  const links = [
  { href: "/", text: "Inicio" },
  { href: "/about", text: "Quiénes somos" },
  { href: "/services", text: "Servicios" },
  { href: "/products", text: "Productos" },
  { href: "/testimonials", text: "Casos de éxito" },
  { href: "/contact", text: "Contacto" },
];

    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
          <Navbar/>

          <div id='home'>
            <Home/>
          </div>

          <div id='about'>
            <Aboutus  />
          </div>

          <div id='services'>
            <Services  />
          </div>

          <div id='location'>
            <Locations  />
          </div>

          <div className="py-2 text-center text-sm font-semibold text-blue-900/90 bg-linear-to-r/srgb from-blue-700/50 to-yellow-300/80">
            Cloud Computing | Servicios Profesionales de TI [2026] ©
            <span className="block font-extralight italic md:inline">
              Todos los Derechos Reservados.
            </span>
            <div className="mt-1 text-sm font-white font-light">
              Powered by JLPG Services Team | <a href="mailto:jose.luis.plata.glez@gmail.com" className="hover:underline">jose.luis.plata.glez@gmail.com</a>
            </div>
          </div>
        
    </>
  )
}

export default App
