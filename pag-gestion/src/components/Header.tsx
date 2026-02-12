import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
    const location = useLocation();
    const esDescargar = location.pathname === "/descargar";
    const esNosotros = location.pathname === "/nosotros";

    const [activeHash, setActiveHash] = useState<string>("#");

    useEffect(() => {
        // Esta función no necesita parámetros para leer el hash actual
        const handleHashChange = () => {
            setActiveHash(window.location.hash || "#");
        };

        window.addEventListener("hashchange", handleHashChange);
        // Manejar la carga inicial de la página
        handleHashChange();

        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    // Tipamos el parámetro como string para VS Code
    const handleNavClick = (hash: string) => {
        setActiveHash(hash);
    };


    return (
        <header className="fixed top-0 w-full z-50 bg-[#0F071A]/80 backdrop-blur-lg border-b border-white/10 py-4 px-6 md:px-10">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* Logo con gradiente */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="bg-gradient-to-br from-purple-600 to-fuchsia-500 p-2 rounded-xl shadow-[0_0_15px_rgba(124,58,237,0.4)] group-hover:scale-110 transition-transform">
                        {/* Icono simple representativo de gestión/IA */}
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h1 className="text-white font-black text-2xl tracking-tighter italic">
                        Gestión<span className="text-fuchsia-500">.</span>
                    </h1>
                </Link>

                {/* Navegación Estilizada */}
                <nav className="hidden md:flex items-center gap-10">
                    {!esDescargar && !esNosotros && (
                        <>
                            <a
                                href="#"
                                onClick={() => handleNavClick("#")}
                                className={`text-sm font-bold tracking-wide transition-all hover:text-purple-400 ${activeHash === "#" ? 'text-white' : 'text-gray-400'}`}
                            >
                                Inicio
                            </a>

                            <a href="#soluciones"
                                onClick={() => handleNavClick("#soluciones")}
                                className={`text-sm font-bold tracking-wide transition-all hover:text-purple-400 ${activeHash === "#soluciones" ? "text-white" : "text-gray-400"}`}
                            >
                                Soluciones
                            </a>

                            <a
                                href="#team"
                                onClick={() => handleNavClick("#team")}
                                className={`text-sm font-bold tracking-wide transition-all hover:text-purple-400 ${activeHash === "#team" ? "text-white" : "text-gray-400"}`}
                            >
                                Equipo de Trabajo
                            </a>
                        </>
                    )}

                    {(esDescargar || esNosotros) && (
                        <>
                            <Link
                                to="/"
                                className={`text-sm font-bold tracking-wide transition-all hover:text-purple-400 ${activeHash === "/" ? "text-white" : "text-gray-400"}`}
                            >
                                Inicio
                            </Link>
                        </>
                    )}
                    <Link
                        to="/nosotros"
                        className={`text-sm font-bold tracking-wide transition-all hover:text-purple-400 ${activeHash === "/nosotros" ? "text-white" : "text-gray-400"}`}
                    >
                        Nosotros
                    </Link>

                    <Link
                        to="/descargar"
                        className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-bold text-white rounded-full group bg-gradient-to-br from-purple-600 to-fuchsia-500 hover:from-purple-500 hover:to-fuchsia-400 shadow-lg shadow-purple-500/30 transition-all active:scale-95"
                    >
                        <span className="relative">Descargar</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}