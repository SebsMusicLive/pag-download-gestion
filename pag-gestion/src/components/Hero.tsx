import { IoMdDownload } from "react-icons/io";
import { FaRegImage } from "react-icons/fa6";


export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20 bg-[#0F071A] ">

            {/* Burbujas Dinámicas */}
            <div className="absolute top-[15%] left-[5%] w-[450px] h-[450px] bg-purple-600/40 rounded-full pointer-events-none z-0 animacion-burbuja-1"></div>
            <div className="absolute bottom-[10%] right-[10%] w-[550px] h-[550px] bg-fuchsia-600/40 rounded-full pointer-events-none z-0 animacion-burbuja-2"></div>

            <div className="relative z-10 text-center max-w-5xl">
                <span className="inline-block px-4 py-1.5 mb-8 text-sm font-bold tracking-widest text-purple-400 uppercase border border-purple-500/30 rounded-full bg-purple-500/10 backdrop-blur-sm">
                    Gestión de Ventas Inteligente
                </span>

                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.05]">
                    Ten control de tus ventas <br />
                    <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
                        Y usa IA para toma de decisiones
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Sistema de gestión de <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
                        ventas, facturación, inventario, reportes y automatización
                    </span> para el proceso comercial de una <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">empresa.</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                    <button className="px-10 py-4 bg-purple-600 text-white rounded-2xl font-bold text-md hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] transition-all active:scale-95 flex items-center gap-2 hover:cursor-pointer">
                        <IoMdDownload className="mr size-5" /> Descargar
                    </button>
                    <button className="px-10 py-4 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/5 backdrop-blur-md transition-all flex items-center gap-2 hover:cursor-pointer">
                        <FaRegImage className="mr size-5" /> Galeria
                    </button>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#0F071A] to-transparent z-10 pointer-events-none"></div>
        </section>
    );
}