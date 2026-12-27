import { useEffect, useState } from "react";
import api, { parseApiError } from "../services/api";
import { Link } from "react-router-dom";
import ExposicionFormModal from "../components/ExposicionFormModal";

function ExposicionesPage() {
  const [exposiciones, setExposiciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  useEffect(() => {
    async function cargarExposiciones() {
      setCargando(true);
      setError(null);
      try {
        const res = await api.get("exposiciones/");
        setExposiciones(res.data);
      } catch (err) {
        setError(parseApiError(err));
      } finally {
        setCargando(false);
      }
    }

    cargarExposiciones();
  }, []);

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Cargando exposiciones...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error.general}</div>;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Exposiciones</h2>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setMostrarModal(true)}
        >
          + Nueva exposición
        </button>
      </div>

      {exposiciones.length === 0 ? (
        <div className="alert alert-info">
          No hay exposiciones registradas.
        </div>
      ) : (
        <div className="row g-3">
          {exposiciones.map((expo) => (
            <div key={expo.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{expo.titulo || expo.nombre}</h5>
                  {expo.fecha_inicio && (
                    <p className="text-muted small mb-2">
                      Inicio: {expo.fecha_inicio}
                      {expo.fecha_fin ? ` — Fin: ${expo.fecha_fin}` : ""}
                    </p>
                  )}
                  {expo.descripcion && (
                    <p className="card-text">{expo.descripcion}</p>
                  )}
                    <div className="mt-auto pt-2 border-top">
                      <strong className="small d-block mb-1">
                        Obras incluidas ({expo.obras?.length || 0}):
                      </strong>
                      {!expo.obras || expo.obras.length === 0 ? (
                        <span className="text-muted small">Sin obras</span>
                      ) : (
                        <ul className="list-unstyled small mb-0">
                          {expo.obras.map((obra) => {
                            const idObra = typeof obra === "object" ? obra.id : obra;
                            const tituloObra =
                              typeof obra === "object" ? obra.titulo : `Obra #${obra}`;
                            return (
                              <li key={idObra}>
                                <Link to={`/obras/${idObra}`}>{tituloObra}</Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
        {mostrarModal && (
          <ExposicionFormModal
            onClose={() => setMostrarModal(false)}
            onCreated={(nuevaExpo) =>
              setExposiciones((prev) => [nuevaExpo, ...prev])
            }
          />
        )}
    </div>
  );
}

export default ExposicionesPage;