import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import GaleriaPage from "./pages/GaleriaPage";

    function App() {
        return (
            <BrowserRouter>
            <Navbar />
            <main className="container py-4">
                <Routes>
                <Route path="/" element={<h2>Galería de obras</h2>} />
                <Route path="/obras/:id" element={<h2>Detalle de obra</h2>} />
                <Route path="/artistas" element={<h2>Artistas</h2>} />
                <Route path="/artistas/:id" element={<h2>Detalle de artista</h2>} />
                <Route path="/exposiciones" element={<h2>Exposiciones</h2>} />
                </Routes>
            </main>
            </BrowserRouter>
        );
    }

export default App;