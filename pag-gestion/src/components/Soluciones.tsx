import { GiTechnoHeart } from "react-icons/gi";
import { MdOutlineAttachMoney } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";


const Soluciones = () => {
    return (
        <section id="soluciones" className="flex gap-10 w-full p-20 bg-[#0F071A] mt-10" >
            <div className="flex flex-col items-center w-1/3">
                <MdOutlineAttachMoney className="size-40" />
                <h4 className="text-3xl font-bold m-4">Gestión de <span className="text-purple-500">Ventas</span></h4>
                <p className="text-center w-1/2 text-gray-400 text-lg">Nuestro sistema de gestión de ventas te permite llevar un <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">control detallado</span> de tus ventas, facturación, clientes,  proveedores y productos.</p>
            </div>
            <div className="flex flex-col items-center w-1/3">
                <div className="flex items-center ">
                    <FaUser className="size-40 ml-8" />
                    <FaPlus className="size-20 ml-[-35px] mt-[-30px] text-purple-500" />
                </div>

                <h4 className="text-3xl font-bold m-4">Trabaja con <span className="text-purple-500">Nosotros</span></h4>
                <p className="text-center w-1/2 text-gray-400 text-lg">Nuestro equipo de expertos te ayudará a <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">implementar y optimizar</span> nuestro sistema de gestión de ventas.</p>
            </div>
            <div className="flex flex-col items-center w-1/3">
                <GiTechnoHeart className="size-40" />
                <h4 className="text-3xl font-bold m-4">Integración con <span className="text-purple-500">IA</span></h4>
                <p className="text-center w-1/2 text-gray-400 text-lg">Nuestra plataforma se integra con <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">las mejores herramientas de IA</span> para ofrecerte soluciones innovadoras</p>
            </div>
        </section>
    )
}
export default Soluciones;