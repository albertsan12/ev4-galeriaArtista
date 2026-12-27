import { useState } from "react";
import api, { parseApiError } from "../services/api";

function ArtistaFormModal({ artista = null, onClose, onSaved }) {
  const esEdicion = Boolean(artista);

  const [nombre, setNombre] = useState(artista?.nombre || "");
  const [biografia, setBiografia] = useState(artista?.biografia || "");
  const [contacto, setContacto] = useState(artista?.contacto || "");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  function validar() {
    const fields = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nombre.trim()) fields.nombre = "El nombre es obligatorio.";
    if (!contacto.trim()) {
      fields.contacto = "El correo de contacto es obligatorio.";
    } else if (!emailRegex.test(contacto.trim())) {
      fields.contacto = "Ingresa un correo válido.";
    }
    return fields;