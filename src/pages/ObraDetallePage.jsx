import { useEffect, useState } from "react";
import api, { parseApiError } from "../services/api";
import { Link, useNavigate, useParams } from "react-router-dom";
import ComentariosSection from "../components/ComentariosSection";

function ObraDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [obra, setObra] = useState(null);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  
  const [cargando, setCargando] = useState(true); 
  const [eliminando, setEliminando] = useState(false);
  const [editando, setEditando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  const [titulo, setTitulo] = useState("");
  const [anio, setAnio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [artistaId, setArtistaId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [imagen, setImagen] = useState(null);

  useEffect(() => {
    async function cargarDatos() {
      setCargando(true);
      setError(null);
      try {
        const [resObra, resArtistas, resCategorias] = await Promise.all([
          api.get(`obras/${id}/`),
          api.get("artistas/"),
          api.get("categorias/"),
        ]);

        const data = resObra.data;
        setObra(data);
        setArtistas(resArtistas.data);
        setCategorias(resCategorias.data);

        // Precargar formulario
        setTitulo(data.titulo || "");
        setAnio(data.anio ?? "");
        setDescripcion(data.descripcion || "");
        setArtistaId(data.artista ?? "");
        setCategoriaId(data.categoria ?? "");
      } catch (err) {
        setError(parseApiError(err));
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, [id]);

  async function handleGuardar(e) {
    e.preventDefault();
    setGuardando(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("titulo", titulo.trim());
      formData.append("anio", anio || "");
      formData.append("descripcion", descripcion.trim());
      if (artistaId) formData.append("artista", artistaId);
      formData.append("categoria", categoriaId || "");
      if (imagen) formData.append("imagen", imagen);

      const res = await api.patch(`obras/${id}/`, formData);
      setObra(res.data);
      setImagen(null);
      setEditando(false);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setGuardando(false);
    }
  }

  function cancelarEdicion() {
    setTitulo(obra.titulo || "");
    setAnio(obra.anio ?? "");
    setDescripcion(obra.descripcion || "");
    setArtistaId(obra.artista ?? "");
    setCategoriaId(obra.categoria ?? "");
    setImagen(null);
    setError(null);
    setEditando(false);
  }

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

  if (error && !obra) {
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

      {error?.general && (
        <div className="alert alert-danger">{error.general}</div>
      )}

      <div className="card shadow-sm">
        <div className="row g-0">
          {obra.imagen && (
            <div className="col-md-5">
              <img
                src={obra.imagen}
                alt={obra.titulo}
                className="img-fluid rounded-start h-100 w-100"
                style={{ objectFit: "cover", maxHeight: "520px" }}
              />
            </div>
          )}

          <div className={obra.imagen ? "col-md-7" : "col-12"}>
            <div className="card-body">
              {!editando ? (
                <>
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
                      className="btn btn-primary"
                      onClick={() => setEditando(true)}
                      disabled={eliminando}
                    >
                      Editar obra
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={handleEliminar}
                      disabled={eliminando}
                    >
                      {eliminando ? "Eliminando..." : "Eliminar obra"}
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleGuardar}>
                  <h4 className="mb-3">Editar obra</h4>

                  <div className="mb-3">
                    <label htmlFor="edit-titulo" className="form-label">
                      Título *
                    </label>
                    <input
                      id="edit-titulo"
                      type="text"
                      className="form-control"
                      value={titulo}
                      onChange={(e) => setTitulo(e.target.value)}
                      required
                    />
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label htmlFor="edit-artista" className="form-label">
                        Artista *
                      </label>
                      <select
                        id="edit-artista"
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
                      <label htmlFor="edit-categoria" className="form-label">
                        Categoría
                      </label>
                      <select
                        id="edit-categoria"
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
                      <label htmlFor="edit-anio" className="form-label">
                        Año
                      </label>
                      <input
                        id="edit-anio"
                        type="number"
                        className="form-control"
                        value={anio}
                        onChange={(e) => setAnio(e.target.value)}
                      />
                    </div>
                    <div className="col-md-8">
                      <label htmlFor="edit-imagen" className="form-label">
                        Cambiar imagen (opcional)
                      </label>
                      <input
                        id="edit-imagen"
                        type="file"
                        accept="image/*"
                        className="form-control"
                        onChange={(e) => setImagen(e.target.files?.[0] || null)}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="edit-descripcion" className="form-label">
                      Descripción
                    </label>
                    <textarea
                      id="edit-descripcion"
                      rows="3"
                      className="form-control"
                      value={descripcion}
                      onChange={(e) => setDescripcion(e.target.value)}
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={guardando}
                    >
                      {guardando ? "Guardando..." : "Guardar cambios"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={cancelarEdicion}
                      disabled={guardando}
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
          <ComentariosSection obraId={id} />
    </div>
  );
}

export default ObraDetallePage;
