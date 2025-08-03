import { Link } from "react-scroll";

function Navbar() {
  const navItems = [
    { label: "Inicio", to: "hero" },
    { label: "Sobre mí", to: "sobremi" },
    { label: "Proyectos", to: "proyectos" },
    { label: "Contacto", to: "contacto" },
  ];

  return (
    <nav className="py-3 px-6 fixed top-0 left-0 w-full z-50 bg-gray-900/30 backdrop-blur-lg">
      <div className="max-w-6xl mx-auto flex justify-end space-x-6 text-sm text-gray-300 font-medium tracking-wide">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            smooth={true}
            duration={500}
            spy={true}
            offset={-60}
            className="relative cursor-pointer hover:text-white transition-colors after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
