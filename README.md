# Página web — Institución Etnoeducativa de Sidón

Sitio oficial de la **Institución Etnoeducativa de Sidón** (Cumbitara, Nariño).

## Sitio en vivo

**https://lrbr87531.github.io/Pagina-iesidon/**

## Despliegue automático

Cada vez que se hace **push a la rama `main`**, GitHub Actions publica el sitio en GitHub Pages.

- Workflow: `.github/workflows/deploy-pages.yml`
- También se puede lanzar a mano: pestaña **Actions** → *Deploy sitio IE Sidón a GitHub Pages* → **Run workflow**

### Activar el workflow (solo una vez)

1. Entra al repositorio en GitHub.
2. **Settings** → **Pages** (menú izquierdo).
3. En *Build and deployment* → **Source**, elige **GitHub Actions**.
4. Guarda. El siguiente push (o un *Run workflow* manual) publicará el sitio.

Si ya usabas *Deploy from a branch* (`main` / root), el sitio seguirá actualizándose; con Actions el proceso queda registrado en la pestaña Actions.

## Actualizar contenidos sin tocar código

Edita los CSV de la carpeta `datos/` (o el Excel maestro de rutas) y súbelos al repositorio:

| Archivo | Qué actualiza |
|---------|----------------|
| `datos/banner.csv` | Carrusel de inicio |
| `datos/noticias.csv` | Página de noticias |
| `datos/galeria.csv` | Galería |
| `datos/documentos.csv` | Enlaces a PDF/Word |
| `datos/enlaces.csv` | SAPRED, correo, teléfono |

Luego: push a `main` → despliegue automático → recarga con Ctrl+F5.

## Estructura principal

- `index.html` — Inicio
- `css/`, `js/` — Estilos y scripts
- `imagenes/` — Fotografías e iconos
- `documentos/` — PEC, PEI y demás archivos oficiales
- `datos/` — Contenido editable (CSV)
