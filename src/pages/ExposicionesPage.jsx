import { useEffect, useState } from "react";
import api, { parseApiError } from "../services/api";

function ExposicionesPage() {
  const [exposiciones, setExposiciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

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
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExposicionesPage;