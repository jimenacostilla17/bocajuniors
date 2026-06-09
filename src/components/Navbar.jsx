import { useState } from "react";
import logo from "../image/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-yellow-400 fixed w-full top-0 z-50">

      <div className="flex justify-between items-center px-5 md:px-10 py-4">

        {/* LOGO + NOMBRE */}
        <div className="flex items-center gap-3">
          <img 
            src={logo} 
            alt="logo" 
            className="w-16 h-16 md:w-24 md:h-24 object-contain"
          />

          <h1 className="text-sm sm:text-lg md:text-xl font-bold leading-tight">
            CABJ
          </h1>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>

        <ul className="hidden md:flex gap-8 list-none">
          <li><a href="#historia">Historia</a></li>
          <li><a href="#jugadores">Jugadores</a></li>
          <li><a href="#club">Sobre el club</a></li>
        </ul>

      </div>

      {/* MENÚ MOBILE */}
      {open && (
        <ul className="md:hidden flex flex-col items-center gap-4 pb-4">
          <li><a href="#historia">Historia</a></li>
          <li><a href="#jugadores">Jugadores</a></li>
          <li><a href="#club">Sobre el club</a></li>
        </ul>
      )}

    </nav>
  );
}

export default Navbar;