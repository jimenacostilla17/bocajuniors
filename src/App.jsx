import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Tarjetas from "./components/Tarjetas";
import Footer from "./components/Footer";

import "tailwindcss/tailwind.css";
import "./App.css";

import bombonera from "./image/bombonera.jpg";
import hinchada from "./image/hinchada.jpg";
import brey from "./image/brey.png";
import dilollo from "./image/dilollo.png";
import weindgant from "./image/weindgant.png";
import costa from "./image/costa.png";
import blanco from "./image/blanco.png";
import ascacibar from "./image/ascacibar.png";
import paredes from "./image/paredes.png";
import delgado from "./image/delgado.png";
import aranda from "./image/aranda.png";
import merientel from "./image/merientel.png";
import gimenez from "./image/gimenez.png";

function App() {

  const [imagen, setImagen] = useState(bombonera);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>

      <Navbar />

      <section id="inicio" className="h-screen relative">

        <img
          src={hinchada}
          alt="Boca"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0a1f44]/80"></div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4">
            Club Atlético Boca Juniors
          </h1>

          <p className="text-lg md:text-xl mb-6 max-w-2xl">
            Pasión, historia y grandeza del fútbol argentino
          </p>

          <a
            href="#historia"
            className="bg-blue-900 text-yellow-400 px-6 py-3 font-semibold rounded-lg hover:bg-blue-800 transition"
          >
            Conocer más
          </a>
        </div>
      </section>

      <section id="historia" className="pt-20 bg-gray-100 scroll-mt-20">

        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">
          NUESTRA HISTORIA
        </h2>

        <div className="text-center mb-10">
          <h3 className="text-xl md:text-2xl font-semibold text-blue-900">
            Un club con identidad única
          </h3>
          <div className="w-20 h-1 bg-yellow-400 mx-auto mt-2"></div>
        </div>

        <div className="h-[45vh] sm:h-[55vh] md:h-[65vh] max-w-4xl mx-auto relative shadow-xl rounded-xl overflow-hidden">

          <img
            src={imagen}
            alt="Estadio"
            className="w-full h-full object-cover"
          />

          <button
            onClick={() =>
              setImagen(imagen === bombonera ? hinchada : bombonera)
            }
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white text-2xl px-4 py-2 rounded-full hover:bg-black/70 transition"
          >
            →
          </button>

        </div>

        <div className="max-w-4xl mx-auto px-6 py-12 text-center">

          <p className="text-lg text-gray-700 mb-6">
            La historia de Boca Juniors, fundado el 3 de abril de 1905, es el relato de una pasión que nació en un banco de la Plaza Solís y se convirtió en un fenómeno mundial.
          </p>

          <p className="text-lg text-gray-700 mb-6">
            Con una hinchada apasionada y una identidad marcada, el club ha sido cuna de grandes jugadores.
          </p>

          <p className="text-lg text-gray-700">
            Su estadio es uno de los más emblemáticos del mundo.
          </p>

        </div>
      </section>

      <section id="jugadores" className="min-h-screen bg-yellow-500 p-10 scroll-mt-20">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-950 mb-4">Equipo titular</h2>

        <div className="w-24 h-1 bg-blue-950 mx-auto mb-12 rounded-full"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 sm:p-6 md:p-10">

          <Tarjetas
            nombre="Leandro Brey"
            posicion="Arquero"
            imagen={brey}
          />

          <Tarjetas
            nombre="Lautaro Di Lollo"
            posicion="Defensor"
            imagen={dilollo}
          />

          <Tarjetas
            nombre="Marcelo Weidgant"
            posicion="Defensor"
            imagen={weindgant}
          />
           <Tarjetas
            nombre="Ayrton Costa"
            posicion="Defensor"
            imagen={costa}
          />
           <Tarjetas
            nombre="Lautaro Blanco"
            posicion="Defensor"
            imagen={blanco}
          />
           <Tarjetas
            nombre="Santiago Ascacibar"
            posicion="Mediocampista"
            imagen={ascacibar}
          />
           <Tarjetas
            nombre="Leandro Paredes"
            posicion="Mediocampista"
            imagen={paredes}
          />
           <Tarjetas
            nombre="Milton Delgado"
            posicion="Mediocampista"
            imagen={delgado}
          />
           <Tarjetas
            nombre="Tomas Aranda"
            posicion="Mediocampista"
            imagen={aranda}
          />
           <Tarjetas
            nombre="Miguel Merentiel"
            posicion="Delantero"
            imagen={merientel}
          />
           <Tarjetas
            nombre="Milton Gimenez"
            posicion="Delantero"
            imagen={gimenez}
          />
          

        </div>
      </section>

      <section id="club" className="bg-[#0a1f44] py-16 px-6 scroll-mt-20">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

          {/* IZQUIERDA */}
<div className="md:w-1/2 text-center md:text-left">
  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
    Identidad Xeneize
  </h2>

  <div className="w-20 h-1 bg-yellow-500 mb-6 mx-auto md:mx-0"></div>

  <p className="text-gray-200">
    Boca Juniors es más que un club: es una pasión que une generaciones.
  </p>
</div>

{/* DERECHA */}
<div className="md:w-1/2 grid gap-6">
  
  <div className="bg-white p-4 rounded-xl shadow-md">
    <h3 className="text-lg font-bold text-blue-900">⚽ Identidad</h3>
    <p className="text-gray-700 text-sm">
      Representa la pasión popular del fútbol argentino.
    </p>
  </div>

  <div className="bg-white p-4 rounded-xl shadow-md">
    <h3 className="text-lg font-bold text-blue-900">💪 Valores</h3>
    <p className="text-gray-700 text-sm">
      Esfuerzo, garra y trabajo en equipo.
    </p>
  </div>

  <div className="bg-white p-4 rounded-xl shadow-md">
    <h3 className="text-lg font-bold text-blue-900">👥 Hinchada</h3>
    <p className="text-gray-700 text-sm">
      Una de las más apasionadas del mundo.
    </p>
  </div>

</div>

        </div>
      </section>

<section className="bg-yellow-500 py-20 px-6">

  <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-950 mb-4">
    Títulos
  </h2>

  <div className="w-24 h-1 bg-blue-950 mx-auto mb-12 rounded-full"></div>

  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition duration-300">
      <div className="text-4xl mb-3">🏆</div>
      <h3 className="text-xl font-bold text-blue-900">Libertadores</h3>
      <p className="text-3xl font-extrabold text-gray-800 mt-2">6</p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition duration-300">
      <div className="text-4xl mb-3">🇦🇷</div>
      <h3 className="text-xl font-bold text-blue-900">Liga Argentina</h3>
      <p className="text-3xl font-extrabold text-gray-800 mt-2">35+</p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition duration-300">
      <div className="text-4xl mb-3">🌎</div>
      <h3 className="text-xl font-bold text-blue-900">Intercontinentales</h3>
      <p className="text-3xl font-extrabold text-gray-800 mt-2">3</p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition duration-300">
      <div className="text-4xl mb-3">🏅</div>
      <h3 className="text-xl font-bold text-blue-900">Copas locales</h3>
      <p className="text-3xl font-extrabold text-gray-800 mt-2">40+</p>
    </div>

  </div>
</section>

      <Footer />

      {showButton && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-10 right-10 bg-yellow-400 text-blue-900 p-3 rounded-full shadow-2xl z-50 hover:bg-yellow-500 transition"
        >
          ↑
        </button>
      )}

    </div>
  );
}

export default App;