import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import GaleriaPage from "./pages/GaleriaPage";
import ObraDetallePage from "./pages/ObraDetallePage";
import ArtistasPage from "./pages/ArtistasPage"
import ArtistaDetallePage from "./pages/ArtistaDetallePage";
import ExposicionesPage from "./pages/ExposicionesPage";

    function App() {
        return (
            <BrowserRouter>
            <Navbar />
            <main className="container py-4">
                <Routes>
                <Route path="/" element={<GaleriaPage />} />
                <Route path="/obras/:id" element={<ObraDetallePage/>} />
                <Route path="/artistas" element={<ArtistasPage/>} />
                <Route path="/artistas/:id" element={<ArtistaDetallePage/>} />
                <Route path="/exposiciones" element={<ExposicionesPage/>} />
                </Routes>
            </main>
            </BrowserRouter>
        );
    }

export default App;