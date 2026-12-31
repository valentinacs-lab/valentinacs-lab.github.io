# Portafolio — Valentina Castelar Saavedra

Portafolio profesional de **Reporting Analyst · Business Intelligence · Data Analytics**.
Sitio bilingüe (inglés / español) construido con React, Vite y Tailwind CSS, preparado
para GitHub Pages.

**En vivo:** https://valentinacs-lab.github.io

---

## Qué contiene

| Sección | Contenido |
|---|---|
| Inicio | Nombre, posicionamiento, frase, botones (proyectos, CV, contacto) y 3 proyectos destacados |
| About | Perfil profesional y cinco pilares de trabajo |
| Projects | Los 10 repositorios públicos, cada uno con ficha completa en una ventana de detalle |
| Skills | Competencias agrupadas, solo con herramientas respaldadas por proyectos o experiencia |
| Experience | Cargos tal como están publicados en LinkedIn, con enlace al proyecto relacionado |
| Contact | Correo, LinkedIn y GitHub |

Cada ficha de proyecto incluye: problema de negocio, objetivo del análisis, datos y origen,
herramientas, hallazgos, recomendaciones, límites y enlace al repositorio.

---

## Publicar el sitio por primera vez

1. **Crea el repositorio** en GitHub con el nombre exacto `valentinacs-lab.github.io`
   (público, sin README ni .gitignore: este proyecto ya los trae).

2. **Sube estos archivos.** Desde tu computador, en la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Portafolio profesional"
   git branch -M main
   git remote add origin https://github.com/valentinacs-lab/valentinacs-lab.github.io.git
   git push -u origin main
   ```

   Si prefieres no usar la terminal, en el repositorio vacío usa
   **Add file → Upload files** y arrastra el contenido de la carpeta
   (incluida la carpeta oculta `.github`).

3. **Activa GitHub Pages:** en el repositorio, `Settings` → `Pages` → en
   **Source** elige **GitHub Actions**. No elijas "Deploy from a branch".

4. Espera uno o dos minutos. En la pestaña `Actions` verás el flujo
   *Deploy to GitHub Pages* en verde, y el sitio quedará en
   https://valentinacs-lab.github.io

A partir de ahí, cada `git push` a `main` vuelve a compilar y publicar el sitio solo.

---

## Trabajar en el sitio localmente

Requiere [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install     # instala dependencias (solo la primera vez)
npm run dev     # servidor local en http://localhost:5173
npm run build   # compila a dist/
npm run preview # revisa la compilación antes de publicar
```

---

## Dónde cambiar cada cosa

Todo el contenido está separado del diseño. No necesitas tocar componentes para
actualizar textos.

| Quiero cambiar... | Archivo |
|---|---|
| Un proyecto (textos, hallazgos, métricas) | `src/data/projects.js` |
| Cargos y funciones | `src/data/experience.js` |
| Competencias | `src/data/skills.js` |
| Textos de la interfaz, correo, enlaces, CV | `src/i18n/strings.js` |
| Colores y tipografías | `tailwind.config.js` |
| Metadatos y SEO | `index.html` |

### Añadir un proyecto nuevo

1. Copia la imagen del dashboard a `public/projects/<nombre-del-repo>.png`.
2. Añade un bloque nuevo en `src/data/projects.js` siguiendo el formato de los
   existentes: el objeto necesita `id`, `number`, `repo`, `image`, `tools`,
   `stack`, `metrics` y los bloques `en` y `es`.
3. `npm run dev` para verlo, luego `git push`.

### Cambiar el CV

Reemplaza los archivos de `public/cv/` conservando los nombres, o cambia las
rutas en `profile.cv` dentro de `src/i18n/strings.js`.

### Cambiar los proyectos destacados del inicio

Edita `featuredIds` al final de `src/data/projects.js`.

---

## Decisiones técnicas

- **Sin framework de enrutamiento.** El sitio es una sola página con anclas, así
  que GitHub Pages lo sirve sin configuración extra ni redirecciones 404.
- **`base: '/'`** en `vite.config.js` porque es un sitio de usuario. Si algún día
  mueves el proyecto a un repositorio distinto (por ejemplo `portfolio`), cambia
  esa línea a `base: '/portfolio/'`.
- **Imágenes optimizadas** a 1600 px de ancho con paleta adaptativa: pesan la
  mitad que los originales sin pérdida visible, y cargan de forma diferida.
- **`.nojekyll`** evita que GitHub Pages procese el sitio con Jekyll y descarte
  carpetas que empiezan por guion bajo.
- **Accesibilidad:** navegación por teclado, enlace de salto al contenido, foco
  visible, `aria-label` en controles, contraste alto y respeto por
  `prefers-reduced-motion` (si el sistema pide menos movimiento, las animaciones
  se desactivan).
- **Idioma:** se detecta del navegador en la primera visita y después se recuerda
  en `localStorage`.

---

## Sobre los datos de los proyectos

Todos los proyectos enlazados usan **datos sintéticos** generados con semilla fija.
No contienen cifras de clientes, pacientes, casos ni empresas reales. El sitio lo
declara en la sección About, en cada tarjeta y en cada ficha de detalle, igual que
lo hacen los README de los repositorios.

---

© Valentina Castelar Saavedra
