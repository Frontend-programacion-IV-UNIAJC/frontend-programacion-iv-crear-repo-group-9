const CLAVE = "etiquetaclara:favoritos";

/** @returns {string[]} */
export function leerFavoritos() {
  try {
    const raw = localStorage.getItem(CLAVE);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

/** @param {string[]} ids */
function guardarFavoritos(ids) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch {
    // Modo privado o sin espacio disponible
  }
}

/**
 * Alterna un snack en favoritos y avisa a la vista.
 * @param {string} id
 * @returns {boolean} true si quedó guardado
 */
export function alternarFavorito(id) {
  const idStr = String(id);
  const actual = leerFavoritos();
  const existe = actual.includes(idStr);
  const siguientes = existe
    ? actual.filter((item) => item !== idStr)
    : [...actual, idStr];

  guardarFavoritos(siguientes);
  document.dispatchEvent(new CustomEvent("favoritos:cambio", { detail: siguientes }));
  return !existe;
}