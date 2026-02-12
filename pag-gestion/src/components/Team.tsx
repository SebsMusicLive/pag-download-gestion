import { RiExportFill } from "react-icons/ri";
import { FaLinkedinIn } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";



const fundadores = [
    {
        nombre: "Sebastián López",
        rol: "Desarrollador FullStack",
        imagen: "./img/Sebastian.webp",
        portafolio: "https://porfolio-sebas-xi.vercel.app/",
        instagram: "https://www.instagram.com/sebaslopezofi/?hl=es",
        linkedin: "https://www.linkedin.com/in/sebaslopezofi/"
    },
    {
        nombre: "Nefer Rojas",
        rol: "Desarrollador Backend y diseñador",
        imagen: "./img/Nefer.webp",
        portafolio: "https://portafolionefer.netlify.app/",
        instagram: "https://www.instagram.com/sneydernef/?hl=es",
        linkedin: "https://www.linkedin.com/in/nefer-sneyder-rojas-a7ba17280/"
    }
]


const Team = () => {
    return (
        <section className="py-32 bg-[#0F071A] -mt-1 relative z-10" id="team">
            <div className="text-center mb-20">
                <h2 className="text-6xl font-black bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent tracking-tighter py-2">Equipo de trabajo</h2>
            </div>
            <div className="flex justify-center gap-10 gap-x-20">
                {fundadores.map((fundador, index) => (

                    <div key={index} className="flex justify-center flex-col items-center border border-white/10 p-6 rounded-2xl w-100 h-110 ">
                        <div className="size-[184px] rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-pink-500 flex items-center justify-center animate-spin-slow group-hover:animate-spin-fast my-4">
                            <img src={fundador.imagen} className="size-[180px] rounded-full object-cover border-2 border-[#0F071A]" alt={fundador.nombre} />
                        </div>
                        <h3 className="text-2xl font-bold">{fundador.nombre}</h3>
                        <p className="text-gray-400">{fundador.rol}</p>
                        <div className="flex justify-between p-6 items-center mt-auto w-full">
                            <a href={fundador.portafolio} target="_blank" rel="noopener noreferrer" className=" hover:scale-110 transition-transform hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:bg-cyan-400/5 transition-colors bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 text-white px-6 py-2 rounded-full font-bold hover:cursor-pointer flex items-center gap-2"><RiExportFill className="mr size-5" />Portafolio</a>
                            <div className="flex gap-1">
                                <a href={fundador.instagram} target="_blank" rel="noopener noreferrer" ><AiFillInstagram className="mr size-8 hover:scale-110 transition-transform" /></a>
                                <a href={fundador.linkedin} target="_blank" rel="noopener noreferrer" ><FaLinkedinIn className="mr size-8 hover:scale-110 transition-transform" /></a>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    )
}

export default Team