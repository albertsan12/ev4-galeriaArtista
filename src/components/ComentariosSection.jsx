import { useEffect, useState } from "react";
import api, { parseApiError } from "../services/api";

function ComentariosSection({ obraId }) {
  const [comentarios, setComentarios] = useState([]);
  const [autor, setAutor] = useState("");
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await api.get(`comentarios/?obra=${obraId}`);
        setComentarios(
          Array.isArray(res.data) ? res.data : res.data.results ?? []
        );
      } catch (err) {
        setError(parseApiError(err));
      }
    }
    cargar();
  }, [obraId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const fields = {};
    if (!autor.trim()) fields.autor = "El autor es obligatorio.";
    if (!texto.trim()) fields.texto = "El texto es obligatorio.";
    if (Object.keys(fields).length) return setError({ fields });

    setEnviando(true);
    try {
      const res = await api.post("comentarios/", {
        obra: Number(obraId),
        autor: autor.trim(),
        texto: texto.trim(),
      });
      setComentarios((prev) => [res.data, ...prev]);
      setAutor("");
      setTexto("");
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setEnviando(false);
    }
  }

  async function handleEliminar(comentarioId) {
    if (!window.confirm("¿Eliminar este comentario?")) return;
    try {
      await api.delete(`comentarios/${comentarioId}/`);
      setComentarios((prev) => prev.filter((c) => c.id !== comentarioId));
    } catch (err) {
      setError(parseApiError(err));
    }
  }

  return (
    <div className="card shadow-sm mt-4">
      <div className="card-body">
        <h4 className="mb-3">Comentarios ({comentarios.length})</h4>
        {error?.general && <div className="alert alert-danger">{error.general}</div>}

        <form onSubmit={handleSubmit} className="mb-4" noValidate>
          <div className="mb-3">
            <label htmlFor="comentario-autor" className="form-label">Autor *</label>
            <input
              id="comentario-autor"
              className={`form-control ${error?.fields?.autor ? "is-invalid" : ""}`}
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
            />
            {error?.fields?.autor && (
              <div className="invalid-feedback">{error.fields.autor}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="comentario-texto" className="form-label">Comentario *</label>
            <textarea
              id="comentario-texto"
              rows="3"
              className={`form-control ${error?.fields?.texto ? "is-invalid" : ""}`}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
            {error?.fields?.texto && (
              <div className="invalid-feedback">{error.fields.texto}</div>
            )}
          </div>

          <button className="btn btn-primary" disabled={enviando}>
            {enviando ? "Enviando..." : "Agregar comentario"}
          </button>
        </form>

        {comentarios.length === 0 ? (
          <p className="text-muted mb-0">Sin comentarios aún.</p>
        ) : (
          <div className="list-group">
            {comentarios.map((c) => (
              <div
                key={c.id}
                className="list-group-item d-flex justify-content-between align-items-start gap-3"
              >
                <div>
                  <h6 className="mb-1">{c.autor}</h6>
                  <p className="mb-0 text-muted">{c.texto}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleEliminar(c.id)}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ComentariosSection;
