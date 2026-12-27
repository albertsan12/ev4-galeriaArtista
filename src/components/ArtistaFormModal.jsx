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
    return fields;
}