import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api, { parseApiError } from "../services/api";
import { Link, useNavigate, useParams } from "react-router-dom";

function ObraDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [obra, setObra] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarObra() {
      setCargando(true);
      setError(null);
      try {
        const res = await api.get(`obras/${id}/`);
        setObra(res.data);
      } catch (err) {
        setError(parseApiError(err));
      } finally {
        setCargando(false);
      }
    }

    cargarObra();
  }, [id]);

    async function handleEliminar() {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar la obra "${obra.titulo}"?`
    );
    if (!confirmar) return;

    setEliminando(true);
    setError(null);
    try {
      await api.delete(`obras/${id}/`);
      navigate("/");
    } catch (err) {
      setError(parseApiError(err));
      setEliminando(false);
    }
  }

  if (cargando) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Cargando obra...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error.general}</div>
        <Link to="/" className="btn btn-outline-secondary">
          Volver a la galería
        </Link>
      </div>
    );
  }

  if (!obra) return null;

  return (
    <div className="container py-4">
      <div className="mb-3">
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          ← Volver a la galería
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="row g-0">
          {obra.imagen && (
            <div className="col-md-5">
              <img
                src={obra.imagen}
                alt={obra.titulo}
                className="img-fluid rounded-start h-100 w-100"
                style={{ objectFit: "cover", maxHeight: "480px" }}
              />
            </div>
          )}
          <div className={obra.imagen ? "col-md-7" : "col-12"}>
            <div className="card-body">
              <h2 className="card-title">{obra.titulo}</h2>
              <p className="text-muted mb-2">
                {obra.anio ? `Año: ${obra.anio}` : "Año no especificado"}
              </p>
              <p className="card-text">
                {obra.descripcion || "Sin descripción."}
              </p>
              <div className="mt-4 d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={handleEliminar}
                  disabled={eliminando}
                >
                  {eliminando ? "Eliminando..." : "Eliminar obra"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ObraDetallePage;
