import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { parseApiError } from "../services/api";
import CategoriaFormModal from "../components/CategoriaFormModal";

function GaleriaPage() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [artistaId, setArtistaId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarModalCategoria, setMostrarModalCategoria] = useState(false);
  
  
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

             <div className="col-md-2 d-flex align-items-end gap-2">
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
                
                <button
                  type="button"
                  className="btn btn-outline-secondary w-100"
                  onClick={() => setMostrarModalCategoria(true)}
                >
                  + Categoría
                </button>
             </div>
       </div>
  
       {/* Error de API o red */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error.general}
        </div>
      )}

      {/* Estado de carga / vacío / grilla */}
      {cargando ? (
        <p className="text-muted">Cargando obras...</p>
      ) : obras.length === 0 ? (
        <div className="alert alert-secondary">
          No se encontraron obras con los filtros seleccionados.
        </div>
      ) : (
        <div className="row g-4">
          {obras.map((obra) => (
            <div key={obra.id} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm">
                {obra.imagen ? (
                  <img
                    src={obra.imagen}
                    alt={obra.titulo}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    className="bg-light text-muted d-flex align-items-center justify-content-center"
                    style={{ height: "200px" }}
                  >
                    Sin imagen
                  </div>
                )}

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{obra.titulo}</h5>
                  <p className="card-text text-muted mb-1">
                    <strong>Artista:</strong>{" "}
                    {obra.artista ? obra.artista.nombre : "Desconocido"}
                  </p>
                  <p className="card-text text-muted mb-3">
                    <strong>Categoría:</strong>{" "}
                    {obra.categoria ? obra.categoria.nombre : "Sin categoría"}
                  </p>
                  <Link
                    to={`/obras/${obra.id}`}
                    className="btn btn-primary btn-sm mt-auto"
                  >
                    Ver detalle
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {mostrarModalCategoria && (
        <CategoriaFormModal
          onClose={() => setMostrarModalCategoria(false)}
          onCreated={(nuevaCat) => {
            setCategorias((prev) =>
              prev.some((c) => c.id === nuevaCat.id) ? prev : [...prev, nuevaCat]
            );
            setCategoriaId(String(nuevaCat.id)); // <-- usa setCategoriaId (tu estado real)
          }}
        />
      )}
    </section>
  );
}

export default GaleriaPage;

