
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className=" min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4 text-center">

    
     {/* Nombre */}
      <motion.h1
        className="text-4xl md:text-6xl font-extrabold"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Nicolás Esteban Vergara Orellana
      </motion.h1>

        
      {/* Titulo */}
      <motion.h2
        className="mt-4 text-xl md:text-2xl font-medium text-gray-300"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        Estudiante de Ingeniería Informática
      </motion.h2>


      {/* Descripcion */} 
      <motion.p
        className="mt-6 max-w-xl text-sm md:text-lg text-gray-400"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.6 }}
      >
        Desarrollador Fullstack especializado en Django, React e IoT
      </motion.p>
    </section>
  );
}

export default Hero;
