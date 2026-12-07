# Portafolio — Manuel Alejandro Gaon Calambas

Portafolio web responsive y accesible de **Manuel Alejandro Gaon Calambas**, estudiante de **Ingeniería de Sistemas en Unicomfacauca**. Incluye información personal, proyectos, stack tecnológico, contacto y **FreelanceFlow**.

**Sitio publicado:** [manuel-gaon.github.io/portafolio](https://manuel-gaon.github.io/portafolio/)  
**GitHub:** [@Manuel-Gaon](https://github.com/Manuel-Gaon)  
**LinkedIn:** [Manuel Gaon](https://www.linkedin.com/in/manuel-gaon-653183394/)  
**Correo:** [manuelgaon4@gmail.com](mailto:manuelgaon4@gmail.com)

## Proyectos

### Portafolio Personal

- Información académica y profesional.
- Tarjetas interactivas con volteo mediante *hover*, clic y teclado.
- Enlaces a correo, LinkedIn, GitHub, proyectos y FreelanceFlow.
- Diseño responsive y estilos oscuros.
- Metadatos, favicon, accesibilidad y movimiento reducido.

### FreelanceFlow

Aplicación web incluida en `freelanceflow.html`, sin backend.

Funciones:

- Crear, ver, editar y eliminar proyectos.
- Buscar por nombre o cliente.
- Filtrar por estado y prioridad.
- Validar formularios.
- Dashboard por estados.
- Registrar cliente, resumen, fecha límite, prioridad y stack tecnológico.
- Consultar detalle.
- Persistir datos con `localStorage`.
- Proteger contenido contra inyección XSS.
- Navegación accesible, responsive y con `prefers-reduced-motion`.

## Tecnologías

- HTML5
- CSS3
- JavaScript ES2022
- `localStorage`
- SVG

No se utilizan frameworks, dependencias de ejecución ni servicios externos.

## Estructura

```text
proyecto/
├── index.html             Portafolio principal
├── proyectos.html         Página de proyectos
├── freelanceflow.html     FreelanceFlow
├── textura.css            Estilos del portafolio y proyectos
├── freelanceflow.css      Estilos de FreelanceFlow
├── script.js              Interacción de tarjetas
├── freelanceflow.js       Lógica de FreelanceFlow
├── black.jpg              Imagen de portada
├── favicon.svg            Favicon
├── README.md
└── .gitignore
```

## Ejecutar localmente

Puedes abrir `index.html`, pero se recomienda un servidor local.

Con Python:

```powershell
cd C:\ruta\al\proyecto
python -m http.server 8000
```

Abre:

```text
http://localhost:8000
```

Con Node.js, también puedes usar un servidor estático:

```powershell
npx serve .
```

## Publicar en GitHub Pages

1. Crea un repositorio público llamado `portafolio`.
2. Sube la rama `main` con el contenido de esta carpeta.
3. En **Settings → Pages**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Espera a que GitHub Pages publique el sitio.

URL para el repositorio `Manuel-Gaon/portafolio`:

```text
https://manuel-gaon.github.io/portafolio/
```

## Validación

Puedes ejecutar con Node.js:

```powershell
npx html-validate index.html proyectos.html freelanceflow.html
node --check script.js
node --check freelanceflow.js
```

El proyecto no incluye credenciales, claves, información de pago ni datos privados. Los datos de FreelanceFlow se guardan únicamente en el navegador del usuario; no se comparten entre dispositivos.

## Datos de contacto

Solo se publica información proporcionada para el portafolio. No se incluye número telefónico.
