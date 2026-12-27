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