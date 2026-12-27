import { useState } from "react";
import api, { parseApiError } from "../services/api";

function ArtistaFormModal({ artista = null, onClose, onSaved }) {
  const esEdicion = Boolean(artista);

  const [nombre, setNombre] = useState(artista?.nombre || "");
  const [biografia, setBiografia] = useState(artista?.biografia || "");
  const [contacto, setContacto] = useState(artista?.contacto || "");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);

        const fields = validar();
        if (Object.keys(fields).length) return setError({ fields });

        setGuardando(true);
        try {
        const payload = {
            nombre: nombre.trim(),
            biografia: biografia.trim(),
            contacto: contacto.trim(),
        };
        const res = esEdicion
            ? await api.patch(`artistas/${artista.id}/`, payload)
            : await api.post("artistas/", payload);

        onSaved(res.data);
        onClose();
        } catch (err) {
        setError(parseApiError(err));
        } finally {
        setGuardando(false);
        }
    }

    return (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="modal-header">
                            <h5 className="modal-title">{esEdicion ? "Editar artista" : "Nuevo artista"}</h5>
                            <button type="button" className="btn-close" onClick={onClose} />
                            </div>

                            <div className="modal-body">
                            {error?.general && <div className="alert alert-danger">{error.general}</div>}

                            <div className="mb-3">
                                <label className="form-label">Nombre *</label>
                                <input
                                className={`form-control ${error?.fields?.nombre ? "is-invalid" : ""}`}
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                />
                                {error?.fields?.nombre && <div className="invalid-feedback">{error.fields.nombre}</div>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Contacto (correo) *</label>
                                <input
                                type="email"
                                className={`form-control ${error?.fields?.contacto ? "is-invalid" : ""}`}
                                value={contacto}
                                onChange={(e) => setContacto(e.target.value)}
                                />
                                {error?.fields?.contacto && <div className="invalid-feedback">{error.fields.contacto}</div>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Biografía</label>
                                <textarea
                                rows="3"
                                className="form-control"
                                value={biografia}
                                onChange={(e) => setBiografia(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={guardando}>
                                Cancelar
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={guardando}>
                                {guardando ? "Guardando..." : esEdicion ? "Guardar cambios" : "Crear artista"}
                            </button>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={guardando}>
                                Cancelar
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={guardando}>
                                {guardando ? "Guardando..." : esEdicion ? "Guardar cambios" : "Crear artista"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ArtistaFormModal;
