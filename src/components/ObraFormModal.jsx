import { useEffect, useState } from "react";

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
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body">Formulario en construcción...</div>
        </div>
      </div>
    </div>
  );
}

export default ObraFormModal;
