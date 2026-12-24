import axios from "axios";

const api = axios.create({
  baseURL: "https://artistas.pythonanywhere.com/api/",
});

export function parseApiError(error) {
  if (!error.response) {
    return {
      kind: "network",
      general: "No hay conexión con el servidor. Revisa tu red e intenta nuevamente.",
      fields: {},
    };
  }

  const { status, data } = error.response;

  // En rutas inexistentes Django con DEBUG=True devuelve HTML en vez de JSON
  if (typeof data === "string" && data.includes("<html")) {
    return {
      kind: status === 404 ? "not_found" : "server",
      general:
        status === 404
          ? "La ruta solicitada no existe."
          : "Ocurrió un error inesperado en el servidor.",
      fields: {},
    };
  }

  if (status === 400 && data && typeof data === "object") {
    const fields = {};
    for (const [campo, mensaje] of Object.entries(data)) {
      fields[campo] = Array.isArray(mensaje) ? mensaje.join(" ") : String(mensaje);
    }
    return {
      kind: "validation",
      general: data.detail ? String(data.detail) : "Revisa los campos del formulario.",
      fields,
    };
  }

  if (status === 404) {
    return {
      kind: "not_found",
      general: data?.detail || "El registro solicitado no existe.",
      fields: {},
    };
  }

  return {
    kind: "server",
    general: data?.detail || `Error del servidor (${status}).`,
    fields: {},
  };
}

export default api;
