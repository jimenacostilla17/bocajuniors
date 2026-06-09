import logo from "../image/logo.png";
function Footer() {
  return (
    <footer className="bg-[#0a1f44] text-white mt-10">

      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">

        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-3">
            Boca Juniors
          </h3>
          <p className="text-gray-300">
            Pasión, historia y grandeza del fútbol argentino. Un club que
            representa a millones de hinchas en todo el mundo.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-3">
            Navegación
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#inicio" className="hover:text-yellow-400">Inicio</a></li>
            <li><a href="#historia" className="hover:text-yellow-400">Historia</a></li>
            <li><a href="#jugadores" className="hover:text-yellow-400">Jugadores</a></li>
            <li><a href="#club" className="hover:text-yellow-400">Sobre el Club</a></li>
          </ul>
        </div>

        <div>
          <img src={logo} alt="logo" className="w-16 h-16 mb-4 object-contain" />
          <h3 className="text-xl font-bold text-yellow-400 mb-3">
            Contacto
          </h3>
          <p className="text-gray-300">Buenos Aires, Argentina</p>
          <p className="text-gray-300">info@bocajuniors.com</p>
          <p className="text-gray-300">+54 11 1234-5678</p>
        </div>

      </div>

      <div className="text-center border-t border-gray-600 py-4 text-gray-400 text-sm">
        © 2026 Boca Juniors 
      </div>

    </footer>
  );
}

export default Footer;