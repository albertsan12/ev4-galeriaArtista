import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { parseApiError } from "../services/api";
import ArtistaFormModal from "../components/ArtistaFormModal"; 

function ArtistaDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [artista, setArtista] = useState(null);
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);
   const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);
  const [editando, setEditando] = useState(false);

  useEffect(() => {
    async function cargarDatos() {
      setCargando(true);
      setError(null);
      try {
        const [resArtista, resObras] = await Promise.all([
          api.get(`artistas/${id}/`),
          api.get(`obras/?artista=${id}`),
        ]);
        setArtista(resArtista.data);
        setObras(resObras.data);
      } catch (err) {
        setError(parseApiError(err));
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, [id]);

  async function handleEliminar() {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar al artista "${artista?.nombre}"? También se eliminarán todas sus obras (${obras.length}).`
    );
    if (!confirmar) return;

    setEliminando(true);
    setError(null);
    try {
      await api.delete(`artistas/${id}/`);
      navigate("/artistas");
    } catch (err) {
      setError(parseApiError(err));
      setEliminando(false);
    }
  }

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Cargando artista...</p>
      </div>
    );
  }

  if (error && !artista) {
    return (
      <div>
        <div className="alert alert-danger">{error.general}</div>
        <Link to="/artistas" className="btn btn-outline-secondary">
          Volver a artistas
        </Link>
      </div>
    );
  }

  if (!artista) return null;

  return (
    <div>
      <div className="mb-3">
        <Link to="/artistas" className="btn btn-outline-secondary btn-sm">
          ← Volver a artistas
        </Link>
      </div>

      {error?.general && (
        <div className="alert alert-danger">{error.general}</div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="card-title mb-1">{artista.nombre}</h2>
          {artista.pais && (
            <p className="text-muted mb-2">{artista.pais}</p>
          )}
           {artista.contacto && (
              <p className="text-muted mb-2">
                <strong>Contacto:</strong> {artista.contacto}
              </p>
           )}
          {artista.biografia && (
            <p className="card-text mb-0">{artista.biografia}</p>
          )}

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-primary btn-sm flex-shrink-0"
              onClick={() => setEditando(true)}
              disabled={eliminando}
            >
              Editar artista
            </button>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm flex-shrink-0"
              onClick={handleEliminar}
              disabled={eliminando}
            >
              {eliminando ? "Eliminando..." : "Eliminar artista"}
            </button>
          </div>
        </div>
      </div>

      <h4 className="mb-3">Obras de {artista.nombre}</h4>
      {obras.length === 0 ? (
        <div className="alert alert-info">
          Este artista aún no tiene obras registradas.
        </div>
      ) : (
        <div className="row g-3">
          {obras.map((obra) => (
            <div key={obra.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                {obra.imagen && (
                  <img
                    src={obra.imagen}
                    alt={obra.titulo}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{obra.titulo}</h5>
                  {obra.anio && (
                    <p className="text-muted small mb-2">Año: {obra.anio}</p>
                  )}
                  <div className="mt-auto">
                    <Link
                      to={`/obras/${obra.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Ver obra
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
        {editando && (
          <ArtistaFormModal
            artista={artista}
            onClose={() => setEditando(false)}
            onSaved={(actualizado) => setArtista(actualizado)}
          />
        )}
    </div>
  );
}

export default ArtistaDetallePage;
