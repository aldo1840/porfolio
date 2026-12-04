# Portafolio Web — Aldo Facundo Vera Maras

Portafolio personal de **Aldo Facundo Vera Maras**, estudiante de la **Tecnicatura en Análisis de Sistemas** (Salta, Argentina). Presenta su perfil, herramientas y proyectos de software de gestión en Python + Flet + SQLite.

## Características

- **100 % estático y autónomo**: HTML5, CSS3 y JavaScript sin frameworks ni dependencias externas en tiempo de ejecución.
- **Fuentes e íconos autohospedados**: `Inter`, `Sora`, Font Awesome y Devicon incluidos en `vendor/` para carga rápida y sin fallos de CDN.
- **Modo claro / oscuro**: detecta la preferencia del sistema y guarda la elección en `localStorage`.
- **Diseño adaptable y accesible**: navegación móvil, animaciones respetando `prefers-reduced-motion` y modal interactivo de detalles de proyectos.

## Proyectos destacados

- **TECNO EXPRESS · Gestión de taller**: aplicación de escritorio en Python + Flet + SQLite para gestión de órdenes, presupuestos en PDF, envío por WhatsApp, stock, caja y reportes.
- **Sistema de Gestión Docente (I.C.S. N° 6034 · Anexo El Galpón)**: plataforma académica para administración de docentes, carreras, materias, designaciones, horarios, licencias y constancias oficiales en PDF/HTML.

## Estructura

```text
portfolio-web/
├── index.html        # Página principal
├── style.css         # Estilos y temas (claro / oscuro)
├── script.js         # Interacciones, tema y modal de proyectos
├── imagen/           # Capturas y logos de proyectos
├── vendor/           # Fuentes e íconos autohospedados
├── .gitignore        # Exclusiones para Git
├── .nojekyll         # Configuración para publicación directa en GitHub Pages
└── README.md         # Documentación del proyecto
```

## Vista previa local

Podés abrir `index.html` directamente en el navegador o levantar un servidor local:

```bash
# Con Python
python -m http.server 8080

# O con Node.js
npx serve .
```

## Publicar en GitHub y GitHub Pages

1. Creá un repositorio nuevo en GitHub (por ejemplo `portfolio`).
2. Subí el contenido de esta carpeta al repositorio:
   ```bash
   git init -b main
   git add .
   git commit -m "Versión inicial del portafolio web"
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
3. Para publicarlo gratis en **GitHub Pages**:
   - Andá a **Settings → Pages** en tu repositorio.
   - En **Source**, elegí **Deploy from a branch**.
   - Seleccioná la rama `main` y la carpeta `/ (root)`, y guardá.
