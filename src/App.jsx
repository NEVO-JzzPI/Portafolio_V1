import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <main className="bg-gray-900 text-white min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Contenido principal y borde */}
      <div className="relative w-full mx-auto max-w-6xl border-l border-r border-white/15 px-6 md:px-16 pt-28 pb-10">

        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/15 z-10" />
        <section id="hero">
          <Hero />
        </section>

        <section id="sobremi" className="min-h-screen flex items-center justify-center">
          <p className="text-2xl">Sobre mí (en desarrollo)</p>
        </section>

        <section id="proyectos" className="min-h-screen flex items-center justify-center">
          <p className="text-2xl">Proyectos (en desarrollo)</p>
        </section>

        <section id="contacto" className="min-h-screen flex items-center justify-center">
          <p className="text-2xl">Contacto (en desarrollo)</p>
        </section>
      </div>
    </main>
  );
}

export default App;
