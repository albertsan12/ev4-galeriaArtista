import { useState } from "react";

export default function GaleriaPage() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [artistaId, setArtistaId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  
    // Carga inicial de selects (artistas y categorías)
    useEffect(() => {
        async function cargarFiltros() {
        try {
            const [resArtistas, resCategorias] = await Promise.all([
            api.get("artistas/"),
            api.get("categorias/"),
            ]);
            setArtistas(resArtistas.data);
            setCategorias(resCategorias.data);
        } catch (err) {
            setError(parseApiError(err));
        }
        }
        cargarFiltros();
    }, []);

    // Carga de obras (se vuelve a ejecutar cuando cambia un filtro)
    useEffect(() => {
        async function cargarObras() {
        setCargando(true);
        setError(null);
        try {
            const res = await api.get("obras/", {
            params: {
                artista: artistaId || undefined,
                categoria: categoriaId || undefined,
            },
            });
            setObras(res.data);
        } catch (err) {
            setError(parseApiError(err));
        } finally {
            setCargando(false);
        }
        }
        cargarObras();
    }, [artistaId, categoriaId]);
  
    return (
    <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-0">Galería de obras</h2>
        </div>
      
        {/* Filtros por artista y categoría */}
        <div className="row g-3 mb-4">
            <div className="col-md-5">
            <label htmlFor="filtro-artista" className="form-label">
                Filtrar por artista
            </label>
            <select
                id="filtro-artista"
                className="form-select"
                value={artistaId}
                onChange={(e) => setArtistaId(e.target.value)}
            >
                <option value="">Todos los artistas</option>
                {artistas.map((artista) => (
                <option key={artista.id} value={artista.id}>
                    {artista.nombre}
                </option>
                ))}
            </select>
            </div>

            <div className="col-md-5">
            <label htmlFor="filtro-categoria" className="form-label">
                Filtrar por categoría
            </label>
            <select
                id="filtro-categoria"
                className="form-select"
                value={categoriaId}
                onChange={(e) => setCategoriaId(e.target.value)}
            >
                <option value="">Todas las categorías</option>
                {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                    {categoria.nombre}
                </option>
                ))}
            </select>
            </div>

            <div className="col-md-2 d-flex align-items-end">
            <button
                type="button"
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                setArtistaId("");
                setCategoriaId("");
                }}
            >
                Limpiar
            </button>
            </div>
        </div>

      <p className="text-muted">Obras cargadas: {obras.length}</p>
    </section>
  );
}

