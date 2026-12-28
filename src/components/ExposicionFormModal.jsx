import { useEffect, useState } from "react";
import api, { parseApiError } from "../services/api";

function ExposicionFormModal({ onClose, onCreated }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [obras, setObras] = useState([]);
  const [obrasSeleccionadas, setObrasSeleccionadas] = useState([]);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarObras() {
      try {
        const res = await api.get("obras/");
        setObras(Array.isArray(res.data) ? res.data : res.data.results ?? []);
      } catch (err) {
        setError(parseApiError(err));
      }
    }
    cargarObras();
  }, []);

  function validar() {
    const fields = {};
    if (!titulo.trim()) fields.titulo = "El título es obligatorio.";
    if (!fechaInicio) fields.fecha_inicio = "La fecha de inicio es obligatoria.";
    if (fechaInicio && fechaFin && fechaFin < fechaInicio) {
      fields.fecha_fin =
        "La fecha de término no puede ser anterior a la de inicio.";
    }
    return fields;
  }

  function toggleObra(id) {
    setObrasSeleccionadas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const fields = validar();
    if (Object.keys(fields).length) return setError({ fields });

    setGuardando(true);
    try {
      const res = await api.post("exposiciones/", {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin || null,
        obras: obrasSeleccionadas,
      });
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
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <form onSubmit={handleSubmit} noValidate>
            <div className="modal-header">
              <h5 className="modal-title">Nueva exposición</h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">
              {error?.general && (
                <div className="alert alert-danger">{error.general}</div>
              )}

              <div className="mb-3">
                <label htmlFor="expo-titulo" className="form-label">
                  Título *
                </label>
                <input
                  id="expo-titulo"
                  className={`form-control ${error?.fields?.titulo ? "is-invalid" : ""}`}
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                />
                {error?.fields?.titulo && (
                  <div className="invalid-feedback">{error.fields.titulo}</div>
                )}
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="expo-inicio" className="form-label">
                    Fecha de inicio *
                  </label>
                  <input
                    id="expo-inicio"
                    type="date"
                    className={`form-control ${error?.fields?.fecha_inicio ? "is-invalid" : ""}`}
                    value={fechaInicio}
                    onChange={(e) => setFechaInicio(e.target.value)}
                  />
                  {error?.fields?.fecha_inicio && (
                    <div className="invalid-feedback">{error.fields.fecha_inicio}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label htmlFor="expo-fin" className="form-label">
                    Fecha de término
                  </label>
                  <input
                    id="expo-fin"
                    type="date"
                    className={`form-control ${error?.fields?.fecha_fin ? "is-invalid" : ""}`}
                    value={fechaFin}
                    onChange={(e) => setFechaFin(e.target.value)}
                  />
                  {error?.fields?.fecha_fin && (
                    <div className="invalid-feedback">{error.fields.fecha_fin}</div>
                  )}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="expo-desc" className="form-label">
                  Descripción
                </label>
                <textarea
                  id="expo-desc"
                  rows="2"
                  className="form-control"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </div>

              <div
                className="border rounded p-2"
                style={{ maxHeight: "190px", overflowY: "auto" }}
              >
                {obras.map((obra) => (
                  <div key={obra.id} className="form-check">
                    <input
                      id={`expo-obra-${obra.id}`}
                      type="checkbox"
                      className="form-check-input"
                      checked={obrasSeleccionadas.includes(obra.id)}
                      onChange={() => toggleObra(obra.id)}
                    />
                    <label
                      htmlFor={`expo-obra-${obra.id}`}
                      className="form-check-label"
                    >
                      {obra.titulo}
                    </label>
                  </div>
                ))}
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
                {guardando ? "Guardando..." : "Crear exposición"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ExposicionFormModal;
