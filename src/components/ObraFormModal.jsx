import { useEffect, useState } from "react";
import api, { parseApiError } from "../services/api";

function ObraFormModal({ show, onClose, artistas, categorias, onCreated }) {
  const [titulo, setTitulo] = useState("");
  const [anio, setAnio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [artistaId, setArtistaId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [imagen, setImagen] = useState(null);

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (show) {
      setError(null);
    }
  }, [show]);

  if (!show) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("titulo", titulo.trim());
      if (anio) formData.append("anio", anio);
      if (descripcion.trim()) formData.append("descripcion", descripcion.trim());
      if (artistaId) formData.append("artista", artistaId);
      if (categoriaId) formData.append("categoria", categoriaId);
      if (imagen) formData.append("imagen", imagen);

      const res = await api.post("obras/", formData);
      setTitulo("");
      setAnio("");
      setDescripcion("");
      setArtistaId("");
      setCategoriaId("");
      setImagen(null);
      onCreated(res.data);
      onClose();
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Nueva obra</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              disabled={enviando}
            />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error?.general && (
                <div className="alert alert-danger">{error.general}</div>
              )}
              <div className="mb-3">
                <label htmlFor="obra-titulo" className="form-label">
                  Título *
                </label>
                <input
                  id="obra-titulo"
                  type="text"
                  className="form-control"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  required
                />
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="obra-artista" className="form-label">
                    Artista *
                  </label>
                  <select
                    id="obra-artista"
                    className="form-select"
                    value={artistaId}
                    onChange={(e) => setArtistaId(e.target.value)}
                    required
                  >
                    <option value="">Selecciona un artista</option>
                    {artistas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.nombre}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label htmlFor="obra-categoria" className="form-label">
                    Categoría
                  </label>
                  <select
                    id="obra-categoria"
                    className="form-select"
                    value={categoriaId}
                    onChange={(e) => setCategoriaId(e.target.value)}
                  >
                    <option value="">Sin categoría</option>
                    {categorias.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-4">
                  <label htmlFor="obra-anio" className="form-label">
                    Año
                  </label>
                  <input
                    id="obra-anio"
                    type="number"
                    className="form-control"
                    value={anio}
                    onChange={(e) => setAnio(e.target.value)}
                  />
                </div>
                <div className="col-md-8">
                  <label htmlFor="obra-imagen" className="form-label">
                    Imagen
                  </label>
                  <input
                    id="obra-imagen"
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={(e) => setImagen(e.target.files?.[0] || null)}
                  />
                </div>
              </div>
              <div className="mb-0">
                <label htmlFor="obra-descripcion" className="form-label">
                  Descripción
                </label>
                <textarea
                  id="obra-descripcion"
                  rows="3"
                  className="form-control"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={enviando}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={enviando}
              >
                {enviando ? "Guardando..." : "Guardar obra"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ObraFormModal;

