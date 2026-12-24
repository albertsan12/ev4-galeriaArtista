import { useState } from "react";

export default function GaleriaPage() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [artistaId, setArtistaId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Galería de obras</h2>
      </div>
      <p className="text-muted">Cargando...</p>
    </section>
  );
}