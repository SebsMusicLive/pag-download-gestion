import Header from "./components/Header";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import Nosotros from "./pages/Nosotros";
import Descargar from "./pages/Descargar";
import { Routes, Route } from "react-router-dom";


export default function App() {
    return (
        <div className="flex flex-col min-h-screen bg-[#0F071A] font-sans antialiased text-white">
            <Header />
            <main className="flex-grow mt-5">
                <Routes>
                    <Route path="/" element={<Inicio />} />
                    <Route path="/nosotros" element={<Nosotros />} />
                    <Route path="/descargar" element={<Descargar />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}