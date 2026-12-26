import { useState } from "react";
import api, { parseApiError } from "../services/api";

function CategoriaFormModal({ onClose, onCreated }) {
  const [nombre, setNombre] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!nombre.trim()) {
      setError({ fields: { nombre: "El nombre es obligatorio." } });
      return;
    }

    setGuardando(true);
    try {
      const res = await api.post("categorias/", { nombre: nombre.trim() });
      onCreated(res.data);
      onClose();
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={handleSubmit} noValidate>
            <div className="modal-header">
              <h5 className="modal-title">Nueva categoría</h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">
              {error?.general && (
                <div className="alert alert-danger">{error.general}</div>
              )}

              <div className="mb-3">
                <label htmlFor="cat-nombre" className="form-label">
                  Nombre *
                </label>
                <input
                  id="cat-nombre"
                  type="text"
                  className={`form-control ${
                    error?.fields?.nombre ? "is-invalid" : ""
                  }`}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Óleo, Escultura, Digital..."
                />
                {error?.fields?.nombre && (
                  <div className="invalid-feedback">{error.fields.nombre}</div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={guardando}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={guardando}
              >
                {guardando ? "Guardando..." : "Crear categoría"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CategoriaFormModal;