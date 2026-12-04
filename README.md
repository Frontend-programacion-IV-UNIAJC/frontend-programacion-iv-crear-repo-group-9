# frontend-programacion-iv-Etiqueta-Clara

# Andrea Valentina Ochoa usuario 1

# Andres Felipe Velez Usuario 2 

## Mapeo de campos de la API
 
| campo de su tarjeta | campo de la API | cómo se obtiene |
| :--- | :--- | :--- |
| ID / Ruta detalle | `code` / `_id` | directo |
| Nombre del producto | `product_name_es` / `product_name` | traducido |
| Marca | `brands` | directo |
| Imagen | `image_front_url` / `image_url` | directo |
| Calorías (kcal) | `nutriments.energy-kcal_100g` | estimado |
| Azúcares (g) | `nutriments.sugars_100g` | directo |
| Grasas saturadas (g) | `nutriments.saturated-fat_100g` | directo |
| Sodio / Sal (g) | `nutriments.salt_100g` | traducido |
| Alérgenos | `allergens_tags` | traducido |
| Sellos / Etiquetas | `nutriscore_grade` / `nova_group` | estimado |

## Evidencia del taller
 
- **Pull Request fusionado en `main`:** [PR #3 — buscador, filtros, paginación y favoritos con JavaScript](https://github.com/frontend-programacion-IV-UNIAJC/frontend-programacion-iv-crear-repo-group-9/pull/3)
- **URL publicada (Listado):** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-9/catalogo/
- **URL publicada (Favoritos):** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-9/favoritos/
 
| Qué se puede buscar | Qué filtros hay | Qué se guarda en favoritos |
| :--- | :--- | :--- |
| Nombre del producto y marca (sin distinción de mayúsculas ni tildes) | Alérgeno declarado por el fabricante (o todos) | IDs de los snacks guardados en `localStorage` (`etiquetaclara:favoritos`) |