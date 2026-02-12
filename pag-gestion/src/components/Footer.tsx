import { FaLinkedinIn } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaTiktok } from "react-icons/fa";

const redesSociales = [
    {
        nombre: "LinkedIn",
        icono: <FaLinkedinIn className="size-7" />,
        url: "https://www.linkedin.com/in/korexal-tech/"
    },
    {
        nombre: "Instagram",
        icono: <AiFillInstagram className="size-7" />,
        url: "https://www.instagram.com/korexaltech/?hl=es"
    },
    {
        nombre: "TikTok",
        icono: <FaTiktok className="size-7" />,
        url: ""
    }
]

export default function Footer() {
    return (
        <footer className="w-full bg-[#0F071A] pt-16 pb-8 px-6 md:px-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12">

                    {/* Lado Izquierdo: Branding */}
                    <div className="space-y-4">
                        <h2 className="text-white font-bold text-xl tracking-tighter">
                            Gestión<span className="text-purple-500 font-black italic text-2xl">AI</span>
                        </h2>
                        <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
                            Potenciado con Inteligencia Artificial para empresas, emprendimientos, negocios, entre otros.
                        </p>
                    </div>

                    {/* Lado Derecho: Links rápidos */}
                    <div className="grid grid-cols-2 gap-12">
                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-2">Producto</h4>
                            <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Funciones</a>
                            <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Precios</a>
                        </div>
                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-2">Legal</h4>
                            <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Privacidad</a>
                            <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">Términos</a>
                        </div>
                    </div>
                </div>

                {/* Línea divisoria y Copyright */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-xs">
                        &copy; 2026 Korexal Tech. Hecho con <span className="text-fuchsia-600">IA</span> para TODOS.
                    </p>
                    <div className="flex gap-4">
                        {/* Aquí puedes poner iconos de redes sociales */}
                        {redesSociales.map((redSocial, index) => (
                            <a key={index} href={redSocial.url} target="_blank" rel="noopener noreferrer" className="size-10 bg-gray-700 rounded-full hover:bg-purple-500 transition-colors cursor-pointer flex items-center justify-center p-2">{redSocial.icono}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}