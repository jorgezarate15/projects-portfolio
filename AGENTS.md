# AGENTS.md

## 1. Descripción y estado del proyecto

Portafolio personal de Jorge Zarate, publicado en [https://jorgezarate.dev](https://jorgezarate.dev). Originalmente era una landing estática en HTML, CSS y JavaScript vanilla; actualmente está migrado a **React + Vite** y desplegado en GitHub Pages mediante GitHub Actions.

La migración completada conserva:

- Una landing de una sola página, sin React Router.
- El dominio `https://jorgezarate.dev`.
- GitHub Pages como plataforma de despliegue.
- La identidad visual azul, naranja y beige.
- Los recursos gráficos originales.
- Una presentación profesional real, sin inventar experiencia, habilidades, proyectos, certificados, métricas ni testimonios.

La migración mejoró modularidad, accesibilidad, responsive, rendimiento y mantenibilidad sin mezclar innecesariamente rediseño, contenido y despliegue.

Estado: **Etapas 0 a 8 completadas**. La única zona de producción es la rama `main`, publicada automáticamente por el workflow de GitHub Actions.

## 2. Perfil profesional e información confirmada

Información confirmada expresamente por el usuario:

- Perfil: **Desarrollador Full Stack Junior**.
- Formación: **Tecnología en Desarrollo de Software en Uniagustiniana**, **en curso**.

Nombre utilizado actualmente en la aplicación:

- Jorge Zarate.
- En metadatos: Jorge David Zarate Martinez.

No se ha confirmado:

- Fechas de inicio o finalización de la formación.
- Años de experiencia.
- Seniority distinto de Junior.
- Experiencia laboral, freelance o profesional adicional.

No inferir ninguno de estos datos.

### Contenido profesional confirmado y publicado

- Habilidades: Java, Python, C++, React, Angular, Node.js, Spring Boot, HTML5, CSS3, JavaScript, Git, GitHub y OpenCode, sin niveles ni porcentajes.
- Veterinaria Azulito: proyecto existente, con HTML5, CSS3 y JavaScript; repositorio `https://github.com/jorgezarate15/Veterinary-website`.
- Arkanoid: proyecto existente, con C++ y raylib; repositorio `https://github.com/jorgezarate15/arkanoid-cpp`.
- Panel de ventas: aplicación de gestión y visualización de ventas, rol Desarrollo Full Stack, en desarrollo, sin demo ni repositorio públicos. Sus tecnologías no están confirmadas.
- Pixel Art Editor: nombre provisional, aplicación web para crear dibujos mediante pixel art, en desarrollo, sin demo ni repositorio. Sus tecnologías no están confirmadas.
- Canales vigentes: correo, GitHub `https://github.com/jorgezarate15` y LinkedIn.
- Uso editorial vigente en la implementación: `Dev-Gor.png` en Hero y `Foto Mia actualizada apra el about.png` en Sobre mí. `Yo.jpeg` permanece en `public/assets/images/` sin uso actual en la interfaz.
- La sección visible “Formación” usa el anchor histórico `#certificates`.
- Credenciales aprobadas para “Formación”:
  - **Maratón Nacional de Programación**: ICPC Colombia 2026, reconocimiento “Honorable Mention”; enlace `https://www.linkedin.com/in/jorge-david-z%C3%A1rate-martinez-45746b266/overlay/Certifications/53672557/treasury/?profileId=ACoAAEE1QsMBrIjfn_NeHKkSBIMan24hX-ZwwMk`.
  - **Web Development with Python**: IBM, septiembre de 2026; enlace `https://www.credly.com/badges/d2d1125d-2b2c-4219-bea9-5f0ebbc31bad/linked_in_profile`.
  - **Agile Explorer**: IBM, agosto de 2026; enlace `https://www.credly.com/badges/6c0973da-c854-46e3-9b9e-302c5e92a69f/linked_in_profile`.
- Escáner de documentos, aplicación Pomodoro, reproductor de música MP3 y gestor de gastos personales son ideas futuras excluidas del portafolio público.
- “Landing fintech” y “API de tareas” están excluidos del nuevo portafolio.

## 3. Stack tecnológico y versiones

### Implementado

- React `19.3.1`.
- React DOM `19.3.1`.
- Lucide React `1.91.0`.
- Vite `8.4.2`.
- `@vitejs/plugin-react` `6.3.1`.
- JavaScript con JSX.
- CSS Modules tradicional mediante archivos `.module.css`.
- Node.js local `26.13.0`.
- npm local `12.2.2`.
- `package-lock.json` con lockfileVersion 3.
- Google Fonts: Poppins (400, 600 y 700) y Press Start 2P, con `display=swap`.

Vite y el plugin React declaran compatibilidad con Node `^20.19.0 || >=22.12.0`. La build fue verificada correctamente con Node 26.13.0.

### Despliegue

- GitHub Actions y GitHub Pages.
- `actions/checkout@v7`.
- `actions/setup-node@v7` con Node `26.13.0` y caché de npm.
- `actions/configure-pages@v6`.
- `actions/upload-pages-artifact@v5`.
- `actions/deploy-pages@v5`.

### Decisiones aprobadas

- React + Vite + JavaScript/JSX.
- CSS Modules.
- Lucide React para iconografía de interfaz.
- Sin gestor de estado global.
- Sin React Router.
- Sin framework CSS.
- Sin librerías externas de animación.
- GitHub Pages con base `/` y salida `dist/`.
- Sin dependencias ni herramientas de testing; verificaciones estáticas básicas con módulos nativos de Node cuando se autoricen.
- Documentación mantenida en `README.md` (pública) y `AGENTS.md` (convenciones internas).

No instalar ESLint, testing, routers, stores, `gh-pages` u otras dependencias sin aprobación explícita.

## 4. Identidad visual y sistema de diseño

### Decisiones visuales aprobadas

- Conservar azul, naranja y beige.
- Evolucionar hacia una estética tecnológica, moderna, fluida y profesional.
- Diseño responsive para móvil, tablet y escritorio.
- Transiciones suaves y microinteracciones intencionales.
- Respetar `prefers-reduced-motion`.
- No sacrificar rendimiento ni accesibilidad por efectos visuales.

Paleta heredada:

- Azul oscuro: `#001BB7`.
- Azul principal: `#0046FF`.
- Naranja: `#FF8040`.
- Beige: `#F5EFD0`.

### Sistema visual implementado en la Etapa 2

La propuesta detallada de la Etapa 2 fue autorizada e implementada con estas decisiones:

- Tokens semánticos en lugar de `--color1`, `--color2`, etc.
- Azul profundo `#050A3A` para superficies oscuras.
- Poppins para texto y encabezados, limitada a los pesos 400, 600 y 700.
- Press Start 2P solo para detalles tecnológicos breves mediante `.font-tech`.
- Escala de espaciado basada en múltiplos de 4 y 8 px.
- Contenedor máximo de 1200 px y gutters fluidos.
- Sombras moderadas, sin blur, glow ni animaciones infinitas.
- Animaciones de entrada basadas únicamente en `transform` y `opacity`.
- Texto oscuro sobre naranja y sin naranja pequeño sobre beige.
- Contraste de texto, enlaces, foco y bordes comprobado contra WCAG AA.
- Utilidades globales limitadas a `.container`, `.surface-dark`, `.font-tech`, `.skip-link`, `.visually-hidden`, `.animate-fade-in`, `.animate-fade-up` y los estados `.reveal` / `.reveal.is-visible`.

## 5. Arquitectura implementada

El proyecto contiene la landing migrada y publicada, los estilos base de la Etapa 2, el contenido estático de la Etapa 3, las interacciones acotadas de la Etapa 4, las correcciones de accesibilidad, responsive y SEO de la Etapa 5, la optimización de imágenes de la Etapa 6, el despliegue de la Etapa 7 y la documentación de cierre de la Etapa 8:

```text
src/
├── main.jsx
├── App.jsx
├── App.module.css
├── components/
│   ├── ui/          # ActionLink, SectionHeader, Tag, Icon
│   ├── layout/      # Header, Navigation, SocialLinks, Footer
│   └── cards/       # SkillCard, ProjectCard
├── sections/        # Hero, About, Skills, Education, Projects, Contact
├── data/            # site.js, skills.js, projects.js
├── hooks/           # Media queries, menú móvil y reveal
└── styles/
    ├── tokens.css
    ├── reset.css
    ├── typography.css
    ├── global.css
    ├── accessibility.css
    └── motion.css
```

- `main.jsx` monta React con `createRoot` y `StrictMode`, e importa los estilos globales en orden de dependencia.
- `App.jsx` compone Header, Hero, About, Skills, Education, Projects, Contact y Footer, conservando el skip link y un único `main`.
- `App.module.css` contiene únicamente la estructura de página y el offset de anchors.
- Los componentes y secciones utilizan CSS Modules tradicional co-localizado.
- `data/site.js` centraliza perfil, formación, navegación y canales; `data/skills.js` y `data/projects.js` contienen únicamente el contenido aprobado.
- `styles/tokens.css` define color, tipografía, espaciado, layout, forma, movimiento, foco, espacio de secciones y altura/capas de cabecera.
- `styles/reset.css`, `typography.css`, `global.css`, `accessibility.css` y `motion.css` conservan las responsabilidades de la Etapa 2; `motion.css` incluye además los estados globales de reveal. `accessibility.css` añade el foco programático sin outline en `main` y secciones, y el halo oscuro del skip link para mantener contraste sobre fondos claros y oscuros.
- `hooks/useMediaQuery.js` y `usePrefersReducedMotion.js` resuelven media queries y preferencias de movimiento de forma reactiva, con limpieza de listeners.
- `hooks/useMobileMenu.js` gestiona apertura, cierre, pulsación fuera, teclado, tacto, foco y limpieza del menú móvil; tras navegar desde el panel móvil enfoca la sección destino con `tabIndex={-1}` y `focus({ preventScroll: true })`, mientras `Escape` devuelve el foco al botón.
- `hooks/useReveal.js` observa cada sección una sola vez, desactiva el observer al revelar y mantiene el contenido visible si falta `IntersectionObserver` o está activo reduced motion.
- Por debajo de `900 px`, Header muestra un botón hamburguesa y Navigation un panel desplegable accesible; desde `900 px` se conserva la navegación de escritorio existente.
- Las seis secciones principales revelan su contenido con opacidad y un desplazamiento de `12 px`, sin animar sus fondos.
- No existen indicador de sección activa, carrusel, utilidades JavaScript ni `CertificateCard`.

Otros elementos implementados:

- `index.html`: entry point de Vite, metadatos SEO confirmados (canonical, robots, Open Graph y Twitter con dimensiones y texto alternativo) y JSON-LD `Person` mínimo.
- `vite.config.js`: plugin React, `base: '/'` y `build.outDir: 'dist'`.
- `public/CNAME`: contiene `jorgezarate.dev` y se copia a `dist/CNAME`.
- `public/robots.txt`: permite rastreo y declara el sitemap.
- `public/sitemap.xml`: URL canónica única `https://jorgezarate.dev/`.
- `public/assets/`: copias de los recursos originales. `public/assets/optimized/` contiene 15 derivados nuevos (14 WebP y 1 PNG) sin modificar los originales.
- `.github/workflows/deploy.yml`: workflow activo que construye y despliega en GitHub Pages con cada push a `main`; ejecutado correctamente en la Etapa 7.
- GitHub Pages: fuente **GitHub Actions**, dominio personalizado `jorgezarate.dev` y **Enforce HTTPS** activo.
- `dist/`: build local generada e ignorada por Git.
- Imágenes optimizadas integradas con `<picture>` y fallback al original: Hero usa WebP `480w`/`960w` con `srcset`, `sizes` y `fetchPriority="high"`; Sobre mí usa WebP de `400w` con `loading="lazy"`; Habilidades usa WebP de hasta `112×112` y conserva los SVG; el favicon usa PNG de `64×64`, mientras Open Graph y Twitter mantienen `Logo.png`.
- `data/skills.js` representa cada icono como objeto: `{ src, webp }` para raster y `{ src }` para SVG. No se añadió AVIF.
- `README.md`: documentación pública del proyecto, stack, arquitectura, desarrollo local, despliegue, dominio, optimización de imágenes, proyectos y contacto.
- `AGENTS.md`: estado de las etapas, convenciones, restricciones y criterios de calidad.

Los antiguos `css/`, `js/` y `assets/` permanecen como referencia legacy. No se cargan desde el nuevo entry point. El archivo `CNAME` de la raíz también proviene del despliegue legacy; el CNAME efectivo del build es `public/CNAME`.

## 6. Estructura final y responsabilidades

La arquitectura está implementada y publicada. Las utilidades JavaScript y `CertificateCard` no fueron necesarias y no existen; el carrusel fue descartado expresamente. La estructura final es:

```text
src/
├── components/
│   ├── ui/          # ActionLink, SectionHeader, Tag, Icon
│   ├── layout/      # Header, Navigation, SocialLinks, Footer
│   └── cards/       # SkillCard, ProjectCard
├── sections/        # Hero, About, Skills, Education, Projects, Contact
├── data/            # Contenido profesional aprobado
├── hooks/           # Media queries, menú móvil y reveal
└── styles/          # Tokens, reset, tipografía, global, accesibilidad, motion
```

Responsabilidades:

- Secciones: composición y semántica.
- Componentes: presentación reutilizable.
- Datos: contenido real, separado del JSX.
- Hooks: comportamiento, listeners, observers y cleanup.
- CSS Modules: estilos locales.
- Estilos globales: tokens, base, foco y preferencias de movimiento.

La sección `Education` está implementada con el nombre visible “Formación” y conserva el anchor histórico `#certificates`. Además de la tarjeta de Tecnología en Desarrollo de Software, incluye las tres credenciales aprobadas expresamente por el usuario. No se han añadido certificados ni credenciales adicionales.

No crear componentes para métricas o testimonios sin contenido validado.

## 7. Recursos originales

Recursos originales conservados en `assets/` (18 archivos):

- `images/Dev-Gor.png`
- `images/Foto Mia actualizada apra el about.png`
- `images/Logo.png`
- `icons/angularLogo.png`
- `icons/astro.png`
- `icons/css.png`
- `icons/git.svg`
- `icons/gitHub.png`
- `icons/html.png`
- `icons/java.png`
- `icons/javascript.webp`
- `icons/logoc++.webp`
- `icons/node.webp`
- `icons/openCode.webp`
- `icons/python.png`
- `icons/react.png`
- `icons/spring-boot-1.svg`
- `icons/Tailwind.png`

`public/assets/` conserva 19 copias originales con los mismos nombres, formatos y capitalización: las 18 anteriores más `images/Yo.jpeg`, que permanece en público sin uso actual en la interfaz.

Derivados de la Etapa 6 en `public/assets/optimized/` (15 archivos nuevos):

- `images/dev-gor-480.webp` y `images/dev-gor-960.webp`.
- `images/about-portrait-400.webp`.
- `images/favicon-64.png`.
- Once iconos WebP de hasta `112×112` en `icons/`; `git.svg` y `spring-boot-1.svg` se mantienen sin derivado.

Reglas:

- No renombrar, convertir, recomprimir ni eliminar originales sin autorización.
- Mantener especialmente la capitalización de `Tailwind.png`, `Dev-Gor.png`, `Logo.png`, `Foto Mia actualizada apra el about.png` y `Yo.jpeg`.
- Las URLs públicas de originales usan `/assets/...`; los derivados usan `/assets/optimized/...`.
- Los derivados se añaden sin sobrescribir originales y siempre tienen fallback al archivo original.
- Los 37 archivos originales existentes en `assets/` y `public/assets/` conservaron su SHA-256 durante la Etapa 6.
- La duplicación entre `assets/` y `public/assets/` es temporal y deliberada.
- No se añadieron variantes AVIF; WebP y PNG optimizado cubren la optimización actual.
- Lucide React se usa para iconos de interfaz, no para sustituir logotipos tecnológicos originales.

## 8. Estado de las etapas

### Etapa 0 — Preparación y línea base

**Completada.**

Se auditaron estructura, recursos, JavaScript, estilos, responsive, SEO, accesibilidad, GitHub Pages y contenido pendiente de validación.

### Etapa 1 — Scaffold y despliegue preliminar

**Completada y validada.**

Resultados:

- React + Vite funcionando.
- CSS Modules comprobado.
- Recursos copiados y verificados.
- Build y preview local correctos.
- HTML generado sin referencias a CSS o JavaScript legacy.
- `CNAME` incluido en la build.
- GitHub Actions preparado, sin ejecución manual ni despliegue.
- Sin commits, push ni publicación.

### Etapa 2 — Sistema visual y estilos base

**Completada. Build y preview local verificados.**

Resultados:

- Tokens semánticos de color, tipografía, espaciado, layout, forma, foco y movimiento.
- Reset, estilos globales, jerarquía tipográfica y utilidades de contenedor y superficie oscura.
- Poppins y Press Start 2P integradas desde Google Fonts con `display=swap` y pesos limitados.
- Foco visible, skip link conectado al `main`, utilidad de contenido visualmente oculto y margen para anchors.
- Animaciones de entrada acotadas y tratamiento reactivo de `prefers-reduced-motion`, sin JavaScript ni observers.
- Estilos globales importados desde `main.jsx` y tokens aplicados al layout temporal mediante CSS Modules.
- `npm run build` completado correctamente.
- Preview local comprobado con respuestas 200 para HTML, CSS, JavaScript, imagen y `CNAME`, sin referencias legacy.
- Catorce combinaciones de texto, enlace, foco y borde comprobadas contra WCAG AA.
- Los 12 recursos originales, copias públicas y copias de build conservan hashes SHA-256 coincidentes.
- Sin componentes o secciones nuevos, dependencias adicionales, cambios en GitHub Actions, commits, push ni despliegue.

### Etapa 3 — Datos y componentes estáticos

**Completada. Build, preview y validación con Chrome headless verificados.**

Resultados:

- Datos separados para perfil, navegación, canales, habilidades y proyectos.
- Componentes UI, layout, tarjetas y seis secciones estáticas con CSS Modules.
- Trece habilidades agrupadas en Lenguajes, Frontend, Backend y Herramientas, sin niveles ni porcentajes.
- Cuatro proyectos: Veterinaria Azulito y Arkanoid como proyectos existentes; Panel de ventas y Pixel Art Editor en desarrollo.
- Repositorios enlazados únicamente para Veterinaria Azulito y Arkanoid; tecnologías y enlaces pendientes omitidos en los otros proyectos.
- Formación en curso visible en `#certificates`, sin fechas ni credenciales inventadas.
- Navegación estática responsive con seis anchors y sin controles inertes.
- Transiciones CSS sutiles, sin hooks, observers, reveals, carrusel ni interacciones de la Etapa 4.
- `npm run build` completado correctamente: CSS de 23,23 kB y JavaScript de 239,22 kB antes de gzip.
- Preview y 13 recursos/bundles comprobados por HTTP, incluidos `CNAME`, imágenes e iconos utilizados.
- Validación headless en 320, 360, 480, 640, 768, 900, 1200 y 1440 px sin overflow horizontal.
- Un único `h1`, un único `main`, anchors válidos, imágenes con `alt`, enlaces externos seguros y objetivos táctiles mínimos comprobados.
- Skip link visible y enfocable, reduced motion reactivo y restauración de preferencias comprobada.
- Catorce combinaciones de color comprobadas contra WCAG AA y capturas revisadas en 320, 768 y 1440 px.
- Los 12 recursos originales, copias públicas y copias de build conservan hashes SHA-256 coincidentes.
- Sin dependencias adicionales, cambios en GitHub Actions, commits, push ni despliegue.

### Etapa 4 — Menú móvil y animaciones de entrada

**Completada. Build, preview y 47 comprobaciones con Chrome headless verificados.**

Resultados:

- Menú hamburguesa implementado exclusivamente por debajo de `900 px`; desde `900 px` se conserva la navegación de escritorio y no se renderiza el botón.
- Botón nativo de `44×44 px`, con `aria-expanded`, `aria-controls`, etiqueta dinámica e iconos `Menu`/`X`.
- El menú cerrado queda fuera del orden de tabulación y se abre con ratón, tacto, `Enter` y `Espacio`.
- Al abrirse por teclado, el foco pasa al primer enlace.
- `Escape` cierra el menú y restaura el foco al botón; seleccionar un enlace cierra y conserva la navegación del anchor; pulsar fuera cierra sin bloquear el scroll.
- Al redimensionar a escritorio se restablece el estado móvil; al volver a móvil, el menú aparece cerrado.
- Animaciones de entrada añadidas a Hero, Sobre mí, Habilidades, Formación, Proyectos y Contacto mediante `IntersectionObserver`.
- Los reveals se ejecutan una sola vez y animan únicamente opacidad y un desplazamiento de `12 px`; los fondos de sección no se animan.
- `prefers-reduced-motion` es reactivo: revela inmediatamente el contenido pendiente y no vuelve a ocultarlo al desactivarse.
- Sin `IntersectionObserver`, las seis secciones permanecen visibles y sin clases de reveal.
- Sin indicador de sección activa, carrusel ni otras funcionalidades.
- Validación headless en `320`, `360`, `480`, `640`, `768`, `899`, `900`, `1200` y `1440 px`, sin overflow horizontal.
- 47 de 47 comprobaciones superadas, sin excepciones ni errores de consola.
- Capturas revisadas a `320 px` con el menú abierto y a `1440 px` en escritorio.
- `npm run build` completado correctamente: CSS de 25,57 kB y JavaScript de 244,75 kB antes de gzip.
- Preview con respuestas 200 para HTML, bundles, `CNAME`, imágenes e iconos; HTML generado sin referencias legacy.
- Sin dependencias adicionales, cambios en contenido o recursos, commits, push ni despliegue.

### Etapa 5 — Accesibilidad, responsive y SEO

**Completada. Build, preview y 46 comprobaciones con Chrome headless verificados.**

Resultados:

- Documento con `lang="es"`, un único `h1`, un `main`, un `header`, un `footer`, landmarks identificados y jerarquía de encabezados sin saltos.
- Imagen de Sobre mí con dimensiones corregidas a `400×400`; las 15 imágenes tienen `alt` y dimensiones declaradas; los 19 SVG decorativos quedan ocultos al árbol accesible.
- 30 enlaces revisados en orden de tabulación, sin elementos ocultos; el nombre accesible empieza por el texto visible (Label in Name) y los enlaces externos añaden “(se abre en una nueva pestaña)” mediante `.visually-hidden`.
- Repositorios, credenciales, canales, correo y marca conservan nombres accesibles descriptivos sin sustituir el texto visible.
- Skip link: primer `Tab` lo enfoca y lo hace visible; `Enter` mueve el foco a `main` sin outline desproporcionado; anillo de foco con contraste ≥ 3:1 sobre fondo claro y oscuro.
- Foco visible en todos los enlaces; contraste WCAG AA en todo el texto visible y en estados hover de acciones y navegación; corregido el hover del canal de contacto.
- Espaciado de texto WCAG y zoom de texto al 200 % sin overflow horizontal ni controles cortados en `1440 px` y `320 px`.
- Tras navegar desde el menú móvil, cada enlace cierra el panel, conserva el anchor y enfoca la sección destino con `tabIndex={-1}`; `Escape` restaura el foco al botón y el tacto funciona igual que el teclado.
- Robustez responsive: `min-width: 0`, `overflow-wrap` puntual, contenedores grid/flex acotados y panel móvil con scroll interno en horizontal, sin overflow en `320`, `360`, `480`, `640`, `768`, `899`, `900`, `1200` y `1440 px`.
- Objetivos táctiles de al menos `44×44 px` en `320 px`; menú abierto dentro del viewport a `320×812` y `812×375`.
- `prefers-reduced-motion` y fallback sin `IntersectionObserver` mantienen las seis secciones visibles y el menú sin animación.
- SEO técnico: canonical, `robots`, Open Graph/Twitter con dimensiones y `alt`, JSON-LD `Person` limitado a datos confirmados, `robots.txt`, `sitemap.xml` y `CNAME` servidos con HTTP 200.
- 46 de 46 comprobaciones superadas, sin excepciones ni errores de consola.
- `npm run build` completado correctamente: HTML de 3,38 kB, CSS de 26,91 kB y JavaScript de 245,26 kB antes de gzip; HTML generado sin referencias legacy.
- Sin dependencias adicionales, cambios en contenido ni recursos, commits, push ni despliegue.

### Etapa 6 — Pruebas y rendimiento

**Completada. Build, preview y revisión visual, responsive y de rendimiento con Chrome verificados.**

Resultados:

- Prioridad de imágenes: 15 derivados nuevos en `public/assets/optimized/` generados localmente con Chrome headless y canvas, sin instalar dependencias ni añadir AVIF.
- Pesos principales: Hero `Dev-Gor.png` `1.124,96 KiB` → WebP `480w` `33,02 KiB` y `960w` `68,30 KiB` (≈ 97 % menos en `480w`); retrato `286,95 KiB` → WebP `29,17 KiB`; icono React `~341 KiB` → `6,58 KiB`; resto de iconos raster entre `1,13` y `5,12 KiB`; favicon `Logo.png` `213,48 KiB` → PNG `5,89 KiB`.
- `Hero.jsx` usa `<picture>` con `srcset`/`sizes`; `About.jsx` y `SkillCard.jsx` usan `<picture>` con fallback; `data/skills.js` adapta los iconos; `index.html` usa el favicon optimizado y conserva `Logo.png` en Open Graph/Twitter. Sin cambios de diseño, contenido, animaciones ni estilos globales.
- `npm run build`: HTML `3,44 kB` (gzip `1,06 kB`), CSS `27,04 kB` (gzip `5,33 kB`), JS `246,49 kB` (gzip `77,08 kB`).
- Comprobaciones estáticas básicas con un script temporal no versionado: `77/77` superadas; incluyen `CNAME`, `robots.txt`, `sitemap.xml`, canonical, JSON-LD, ausencia de referencias legacy, presupuestos de peso y existencia/copia en `dist` de los 15 derivados. `package.json` conserva solo `dev`, `build` y `preview`; no se añadieron tests permanentes ni dependencias.
- Integridad: los 37 archivos originales existentes en `assets/` y `public/assets/` conservaron su SHA-256; solo se añadieron los 15 archivos bajo `public/assets/optimized/`.
- Revisión con Chrome `159.0.8154.110` en `320`, `360`, `480`, `640`, `768`, `899`, `900`, `1200` y `1440 px`: sin overflow horizontal, seis secciones reveladas, 15 imágenes cargadas, sin errores de consola ni solicitudes de originales pesados; las imágenes raster se sirvieron como WebP/PNG optimizado y los dos SVG originales se conservaron.
- Menú móvil verificado a `360 px`: apertura, foco en el primer enlace, cierre con `Escape` y restauración del foco al botón.
- Capturas revisadas en `320 px` (página completa), `768 px` (página completa) y `1440 px` (viewport y página completa), sin regresiones visuales.
- Rendimiento de laboratorio con Chrome DevTools Protocol, preview de producción y transferencia local (sin contar fuentes de Google):
  - Escritorio `1440×900`, DPR 1, sin estrangulación: FCP/LCP `188 ms`, CLS `0,0004`, carga local inicial `182,1 KiB`, total local tras recorrer la página `194,0 KiB`; sin long tasks > 50 ms.
  - Móvil `390×844`, DPR 3, Slow 4G (`1,6 Mbps`, `150 ms`) y CPU `4×`: FCP `904 ms`, LCP `1.332 ms` (H1), CLS `0,0161`, TBT aproximado `4 ms`, carga local inicial `185,9 KiB`, total local tras recorrer la página `229,3 KiB`; sin errores ni respuestas HTTP ≥ 400.
- Sin dependencias adicionales, cambios en `package.json`, GitHub Actions, contenido, commits, push ni despliegue.

### Etapa 7 — Publicación y verificación

**Completada. Sitio React publicado y verificado en `https://jorgezarate.dev`.**

Resultados:

- Respaldo del sitio anterior creado en la rama remota `legacy-pages-backup`, apuntando a `6105d76`; se conserva para reversión.
- Etapas 1–6 revisadas, commiteadas y subidas en `redesign-react` (`bf7e63a`, 98 archivos); sin secretos ni archivos ajenos.
- Pull Request #1 fusionado en `main` con merge commit `c7d2202`; sin push directo a `main`.
- GitHub Pages cambió de “Deploy from a branch” a **GitHub Actions** justo antes del merge, conservando `jorgezarate.dev` y **Enforce HTTPS**.
- Workflow `Deploy React site to GitHub Pages` ejecutado correctamente (run `50656001633`): jobs `Build` y `Deploy` en verde.
- Artefacto `github-pages` (`17377983145`, 2.466.646 bytes) verificado: `CNAME`, `index.html` de 3.441 bytes, `robots.txt`, `sitemap.xml`, bundles con hash y los 15 derivados optimizados en la raíz.
- Deploy de GitHub Pages `8708367030` sobre `c7d2202`.
- DNS sin cambios en Name.com: cuatro registros A del apex hacia GitHub Pages y CNAME de `www` a `jorgezarate15.github.io`; nameservers de Name.com intactos.
- Verificación HTTP: `http://jorgezarate.dev` y `https://www.jorgezarate.dev` redirigen con `301` a `https://jorgezarate.dev/`; apex responde `200` con el HTML nuevo, título `Jorge Zarate | Desarrollador Full Stack Junior`, bundles con hash, `robots.txt`, `sitemap.xml`, `Logo.png` y los 15 derivados optimizados con `200`; `/css/home.css` y `/js/main.js` responden `404`; la URL del proyecto en `github.io` redirige al dominio personalizado.
- TLS verificado: certificado Let's Encrypt `CN=jorgezarate.dev`, válido del 23-11-2026 al 21-02-2027.
- Revisión con Chrome `159.0.8154.110` sobre producción en `320`, `360`, `480`, `640`, `768`, `899`, `900`, `1200` y `1440 px`: sin overflow horizontal, seis secciones visibles, 15 imágenes cargadas, un `h1`, un `main`, sin errores de consola, sin respuestas ≥ 400 y sin solicitudes de originales pesados; las imágenes raster se sirvieron como WebP/PNG optimizado y los dos SVG originales se conservaron.
- Menú móvil verificado a `360 px`: apertura, foco en el primer enlace, cierre con `Escape` y restauración del foco al botón.
- Capturas de producción en `320`, `768` y `1440 px` idénticas por SHA-256 a las capturas locales de la Etapa 6, sin regresiones visuales.
- Rendimiento de producción con Chrome DevTools Protocol, transferencia local (sin contar fuentes de Google):
  - Escritorio `1440×900`, DPR 1: FCP `224 ms`, LCP `320 ms` (Hero WebP), CLS `0,0004`, TTFB `16 ms`, carga local inicial `182,9 KiB`, total local `194,0 KiB`; sin long tasks > 50 ms.
  - Móvil `390×844`, DPR 3, Slow 4G y CPU `4×`: FCP `920 ms`, LCP `1.340 ms` (H1), CLS `0,0928` (< 0,1), TTFB `152 ms`, carga local inicial `186,6 KiB`, total local `229,3 KiB`; sin errores ni respuestas HTTP ≥ 400.
- `main` local actualizado por fast-forward a `c7d2202`; ramas `redesign-react` y `legacy-pages-backup` conservadas.

### Etapa 8 — Documentación y cierre del proyecto

**Completada. Documentación de cierre actualizada.**

Resultados:

- `README.md` reescrito por completo en español y UTF-8: presentación, enlace de producción, stack y versiones reales, características, arquitectura, instalación y desarrollo local, despliegue con GitHub Actions y Pages, dominio personalizado y DNS, optimización de imágenes, proyectos completados/en desarrollo/futuros, guía para añadir proyectos, autor y contacto.
- `AGENTS.md` actualizado al estado final: etapas 0–8 completadas, publicación real, convenciones vigentes, flujo de trabajo y criterios de calidad; eliminadas referencias obsoletas a “Etapa 7 pendiente”, workflow no ejecutado y trabajo exclusivo en `redesign-react`.
- Solo se modificaron `README.md` y `AGENTS.md`; sin cambios en código fuente, estilos, animaciones, `index.html`, `vite.config.js`, workflow, `package.json`, `package-lock.json`, recursos originales ni DNS.
- `npm run build` completado correctamente; la documentación no forma parte del bundle ni del artefacto de `dist/`.
- Sin dependencias adicionales, cambios en `package.json`/`package-lock.json`, cambios DNS ni eliminación de recursos.

### Estado final

Todas las etapas de la migración (0 a 8) están completadas. No hay etapas pendientes. Cualquier modificación futura requiere aprobación explícita y debe seguir el flujo de rama, Pull Request, verificación y merge commit descrito en este archivo.

## 9. Decisiones técnicas aprobadas

- Landing de una sola página.
- Navegación mediante anchors.
- React sin Router ni estado global.
- JavaScript/JSX, no TypeScript.
- CSS Modules y estilos globales limitados.
- Datos separados de la presentación.
- Hooks para comportamiento con cleanup.
- GitHub Pages y dominio `jorgezarate.dev`.
- Vite con `base: '/'` y salida `dist/`.
- `CNAME` dentro de `public/`; el `CNAME` de la raíz es legado.
- `package-lock.json` versionable, no ignorado.
- `dist/` y `node_modules/` ignorados.
- Workflow limitado a `push` sobre `main`.
- `workflow_dispatch` ausente intencionalmente; no añadirlo sin aprobación.
- Publicación activa en GitHub Pages con fuente **GitHub Actions**, dominio personalizado `jorgezarate.dev` y **Enforce HTTPS** activo.
- Integración de cambios mediante rama, Pull Request y merge commit; sin push directo a `main`.
- Rama `legacy-pages-backup` conservada como respaldo del sitio anterior; no eliminarla.
- DNS en Name.com ya configurado y verificado; no requiere cambios para desplegar.
- Menú hamburguesa limitado a viewports inferiores a `900 px`; la navegación de escritorio se conserva sin cambios.
- Reveals por sección con `IntersectionObserver`, ejecución única, opacidad y `transform`, fallback visible y reduced motion reactivo.
- Sin indicador de sección activa ni carrusel.
- Conservación de anchors existentes, incluido `#Skills` y `#certificates`.
- Navegación desde el menú móvil enfoca la sección destino; `Escape` restaura el foco al botón del menú.
- Nombres accesibles basados en el texto visible, con contexto adicional mediante `.visually-hidden`; sin `aria-label` sustitutivos en enlaces con texto visible.
- Foco azul en superficies claras y naranja en superficies oscuras; el skip link combina anillo naranja y halo oscuro para contrastar sobre ambos fondos.
- SEO técnico con `robots.txt`, `sitemap.xml`, metadatos sociales completos y JSON-LD `Person` mínimo limitado a información confirmada.
- Verificaciones estáticas básicas sin suite ni herramientas de testing; scripts temporales no versionados y `package.json` sin scripts extra.
- Imágenes optimizadas como derivados WebP/PNG en `public/assets/optimized/`, con `<picture>` y fallback al original; sin AVIF ni modificación de originales.
- Objetivos de rendimiento orientativos, supeditados a conservar la calidad visual y el contenido.
- Documentación de cierre en `README.md` y `AGENTS.md` mantenida sincronizada con el contenido confirmado.

## 10. Información pendiente de validación

No incorporar como hechos sin aprobación:

- No incorporar certificaciones, formación completada, experiencia, métricas o proyectos en JSON-LD o metadatos SEO sin respaldo confirmado.
- Tailwind CSS, Astro u otras habilidades fuera de las 13 confirmadas.
- React y Node.js como tecnologías efectivamente utilizadas en Panel de ventas.
- Tecnologías de Pixel Art Editor.
- Nuevas funcionalidades, resultados, capturas, demos o repositorios de los proyectos en desarrollo.
- Certificados de JavaScript, Node.js y Python.
- Emisores, niveles, años, IDs y URLs de credenciales no aprobadas.
- “03 credenciales activas” y “Ruta fullstack 2025-2026”.
- Métricas `+12`, `99%` y tiempo promedio de respuesta de 24 horas.
- Testimonio anónimo y expresión “Feedback real”.
- Disponibilidad full-time, freelance, remota o híbrida.
- Zona horaria UTC-5.
- Experiencia en móvil, Cloud, SSR, auth, bases de datos, CI/CD, testing o monitoreo.
- Canal de YouTube `@ジJorge`.
- URL de CV o calendario.
- Fechas de inicio o finalización de la formación en Uniagustiniana.

La infraestructura de Pages, DNS, HTTPS y dominio personalizado ya está configurada y verificada. No modificarla sin autorización explícita.

## 11. Seguridad, Git y despliegue

- La rama de producción es `main`. Un push o merge a `main` dispara el despliegue automático en GitHub Pages.
- Desarrollar cambios en ramas creadas desde `main`.
- Integrar cambios en `main` mediante Pull Request y merge commit, con autorización explícita.
- No hacer push directo a `main`.
- No hacer force-push ni reescribir el historial de `main`.
- No eliminar la rama `legacy-pages-backup`.
- No hacer commits, push, merge ni desplegar sin autorización explícita y específica.
- No cambiar DNS, HTTPS, dominio personalizado, configuración de Pages ni settings remotos sin autorización explícita.
- No instalar dependencias adicionales sin aprobación.
- No eliminar, renombrar ni modificar recursos originales.
- No avanzar cambios fuera del alcance autorizado.
- Verificar rama, estado del árbol, remoto y archivos existentes antes de reanudar.
- Preservar cambios locales y no sobrescribir trabajo válido al reanudar.
- No afirmar que una funcionalidad está implementada si solo está planificada.
- Para revertir un despliegue defectuoso: usar `git revert` del merge en `main` (sin reescribir historial) o, como respaldo completo del sitio legacy, reconfigurar temporalmente Pages hacia `legacy-pages-backup`.

## 12. Comandos y flujo de trabajo

Requisitos locales registrados:

```powershell
node --version  # 26.13.0
npm --version   # 12.2.2
```

Instalación reproducible desde el lockfile:

```powershell
npm ci
```

Desarrollo local:

```powershell
npm run dev -- --host 127.0.0.1
```

Build:

```powershell
npm run build
```

Preview local de la build:

```powershell
npm run preview -- --host 127.0.0.1
```

Comprobación de dependencias directas:

```powershell
npm ls --depth=0
```

`package.json` mantiene únicamente `dev`, `build` y `preview`; no existen scripts permanentes de lint o test. Las comprobaciones estáticas de las etapas 6 y 7 se ejecutaron con scripts temporales no versionados. No documentar scripts de lint o test como disponibles.

Flujo de trabajo:

1. Crear rama desde `main`.
2. Modificar y verificar localmente (`npm ci`, `npm run build`, preview cuando corresponda).
3. Hacer commit y push de la rama.
4. Abrir Pull Request hacia `main`.
5. Revisar y fusionar con merge commit.
6. Supervisar el workflow de GitHub Actions (`Build` y `Deploy`).
7. Verificar producción por HTTP y, cuando haya cambios visuales o de comportamiento, con Chrome en escritorio y móvil.

No existe despliegue manual ni `workflow_dispatch`; el despliegue se realiza únicamente con el workflow disparado por `push` a `main`.

## 13. Criterios de calidad

### Build y arquitectura

- `npm run build` debe finalizar correctamente.
- El preview debe servir HTML, bundles, `CNAME` y recursos.
- El HTML generado no debe cargar CSS ni JavaScript legacy.
- No introducir dependencias o estado global innecesarios.
- Limpiar listeners, observers y frames en los hooks.

### Accesibilidad

- Un único `h1` y jerarquía coherente.
- Landmarks y skip link.
- Navegación completa por teclado.
- Foco visible.
- Menú móvil cerrado fuera del orden de tabulación.
- Cierre con `Escape` y restauración del foco.
- Apertura del menú móvil por teclado, ratón y tacto.
- Contraste WCAG AA.
- `prefers-reduced-motion` respetado y reactivo.
- Textos alternativos adecuados e iconos decorativos ocultos.

### Responsive

- Diseño mobile-first.
- Sin overflow horizontal a 320 px.
- Validar 320, 360, 480, 640, 768, 900, 1200 y 1440 px.
- Objetivos táctiles aproximados de 44×44 px.
- Imágenes fluidas y dimensiones intrínsecas.
- No ocultar scrollbars.

### Rendimiento

- Animar principalmente `transform` y `opacity`.
- Evitar parallax, blur intensivo y animaciones infinitas innecesarias.
- Imports nombrados de Lucide React.
- Servir derivados optimizados con `<picture>` y fallback al original; mantener `loading="lazy"` en imágenes inferiores y `fetchPriority="high"` solo en la imagen LCP.
- Los presupuestos de peso son orientativos y no justifican sacrificar calidad visual.
- Limitar pesos de fuentes.
- Revisar bundle, LCP y CLS antes de producción con Chrome.
- No optimizar eliminando o modificando los recursos originales.

### SEO, contenido y documentación

- Mantener canonical y Open Graph con `jorgezarate.dev`.
- Metadatos basados únicamente en información confirmada.
- No añadir datos estructurados de certificados, reseñas o proyectos sin respaldo.
- No publicar CTAs cuyo destino no cumpla su promesa.
- `CNAME` debe estar presente en la raíz de `dist/`.
- Mantener `README.md` y `AGENTS.md` sincronizados con versiones, proyectos, estado de etapas, comandos y decisiones reales.
- No documentar funcionalidades, tecnologías, métricas ni proyectos no confirmados.

### Despliegue

- El workflow debe terminar en verde en `Build` y `Deploy`.
- El artefacto debe contener `CNAME`, `index.html`, bundles con hash, `robots.txt`, `sitemap.xml` y los derivados optimizados.
- `http://jorgezarate.dev` y `https://www.jorgezarate.dev` deben redirigir a `https://jorgezarate.dev/`.
- `https://jorgezarate.dev/` debe responder `200` con el HTML actualizado y sin referencias legacy.
- No debe haber errores de consola, respuestas ≥ 400 ni solicitudes de originales pesados.

## 14. Mantenimiento de este archivo

`AGENTS.md` debe actualizarse cuando:

- Se apruebe un cambio arquitectónico o de diseño.
- Se complete o modifique una etapa.
- Cambien dependencias o versiones relevantes.
- Se modifiquen decisiones visuales, técnicas, de despliegue o de seguridad.
- Se valide o descarte contenido profesional.
- Cambien las reglas de Git, despliegue o seguridad.
- Se modifique la estructura o responsabilidad de carpetas documentadas.

`README.md` debe actualizarse cuando cambien la presentación pública, el stack y sus versiones, los comandos de instalación/desarrollo, el proceso de despliegue y dominio, la optimización de imágenes, el estado o los enlaces de los proyectos, o los canales de contacto.

Al actualizar cualquiera de los dos archivos, conservar la distinción entre implementado, aprobado, propuesto y pendiente de validación, y evitar afirmar como hechos datos no confirmados.
