import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { parseApiError } from "../services/api";
import ArtistaFormModal from "../components/ArtistaFormModal"

function ArtistasPage() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  useEffect(() => {
    async function cargarArtistas() {
      setCargando(true);
      setError(null);
      try {
        const res = await api.get("artistas/");
        setArtistas(res.data);
      } catch (err) {
        setError(parseApiError(err));
      } finally {
        setCargando(false);
      }
    }

    cargarArtistas();
  }, []);

  async function handleEliminar(artista) {
    const confirmar = window.confirm(
      `¿Eliminar a "${artista.nombre}"?\n\nADVERTENCIA: También se eliminarán todas sus obras.`
    );
    if (!confirmar) return;

    setError(null);
    try {
      await api.delete(`artistas/${artista.id}/`);
      setArtistas((prev) => prev.filter((a) => a.id !== artista.id));
    } catch (err) {
      setError(parseApiError(err));
    }
  }

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Cargando artistas...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error.general}</div>;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Artistas</h2>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setMostrarModal(true)}
        >
          + Nuevo artista
        </button>
      </div>

      {artistas.length === 0 ? (
        <div className="alert alert-info">No hay artistas registrados.</div>
      ) : (
        <div className="row g-3">
          {artistas.map((artista) => (
            <div key={artista.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{artista.nombre}</h5>
                  {artista.pais && (
                    <p className="text-muted mb-2">{artista.pais}</p>
                  )}
                  <div className="mt-auto">
                    <Link
                      to={`/artistas/${artista.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Ver detalle
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {mostrarModal && (
        <ArtistaFormModal
          onClose={() => setMostrarModal(false)}
          onSaved={(nuevo) => setArtistas((prev) => [...prev, nuevo])}
        />
      )}
    </div>
  );
}

export default ArtistasPage;