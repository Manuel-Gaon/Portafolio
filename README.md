# Portafolio — Manuel Alejandro Gaon Calambas

Portafolio web responsive y accesible de **Manuel Alejandro Gaon Calambas**, estudiante de **Ingeniería de Sistemas en Unicomfacauca**. Incluye información personal, proyectos, stack tecnológico y contacto, con enlaces a **FreelanceFlow Full-Stack**.

**Sitio publicado:** [manuel-gaon.github.io/Portafolio](https://manuel-gaon.github.io/Portafolio/)  
**GitHub:** [@Manuel-Gaon](https://github.com/Manuel-Gaon)  
**LinkedIn:** [Manuel Gaon](https://www.linkedin.com/in/manuel-gaon-653183394/)  
**Correo:** [manuelgaon4@gmail.com](mailto:manuelgaon4@gmail.com)  
**Currículum (CV):** [cv-manuel-gaon.pdf](cv-manuel-gaon.pdf)

## Capturas

![Portafolio](capturas/portafolio.png)
![Proyectos](capturas/proyectos.png)

## Proyectos

### Portafolio Personal

- Tarjetas interactivas con volteo mediante *hover*, clic y teclado.
- Enlaces a correo, LinkedIn, GitHub, portafolio publicado y página de proyectos.
- Diseño responsive y estilos oscuros.
- Metadatos, favicon, accesibilidad y movimiento reducido.

### FreelanceFlow Full-Stack

Aplicación full-stack separada en `../freelanceflow-fullstack`. Requiere **Node.js 22**; no forma parte del sitio estático de GitHub Pages. La tarjeta de `proyectos.html` abre la demo online: [freelanceflow-fullstack.onrender.com](https://freelanceflow-fullstack.onrender.com).

Funciones:

- Cuentas, inicio/cierre de sesión y datos separados por usuario.
- Crear, ver, editar y eliminar proyectos.
- Buscar por nombre o cliente.
- Filtrar por estado y prioridad; ordenar y paginar.
- Validar formularios en frontend y backend; fechas límite no pasadas.
- Dashboard por estados, proyectos vencidos y próximos.
- Registrar cliente, resumen, fecha límite, prioridad y stack tecnológico.
- Consultar detalle, timestamps y versión.
- Persistir datos con **SQLite**; sincronizar entre dispositivos y pestañas.
- Exportar e importar JSON, incluido backup del FreelanceFlow original.
- Proteger contra inyección XSS, inyección SQL, CSRF y acceso ajeno.
- Navegación accesible, responsive y con `prefers-reduced-motion`.

Ejecutar FreelanceFlow Full-Stack:

```powershell
cd ..\freelanceflow-fullstack
npm install
npm start
```

Abre `http://localhost:3000`. La documentación completa está en `../freelanceflow-fullstack/README.md`.

## Tecnologías

**Portafolio original:**

- HTML5
- CSS3
- JavaScript ES2022
- SVG

No requiere frameworks ni dependencias de ejecución. **FreelanceFlow Full-Stack** es un proyecto separado con Node.js, Express, SQLite, API REST y testing; no altera la parte estática del portafolio.

## Estructura

```text
proyecto/
├── index.html             Portafolio principal
├── proyectos.html         Página de proyectos; tarjeta FreelanceFlow Full-Stack
├── textura.css            Estilos del portafolio y proyectos
├── script.js              Interacción de tarjetas
├── capturas/              Capturas del sitio para el README
├── favicon.svg            Favicon
├── cv-manuel-gaon.pdf     Currículum en PDF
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

El sitio está publicado desde la rama `main` y la carpeta `/ (root)`. Al hacer `push` a `main`, GitHub Pages reconstruye el sitio automáticamente.

Para replicarlo en otro repositorio:

1. Crea un repositorio público llamado `Portafolio`.
2. Sube la rama `main` con el contenido de esta carpeta.
3. En **Settings → Pages**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Espera a que GitHub Pages publique el sitio.

URL del repositorio `Manuel-Gaon/Portafolio`:

```text
https://manuel-gaon.github.io/Portafolio/
```

## Validación

Puedes ejecutar con Node.js:

```powershell
npx html-validate index.html proyectos.html
node --check script.js
```

FreelanceFlow Full-Stack:

```powershell
cd ..\freelanceflow-fullstack
npm test
npm run check
```

El proyecto no incluye credenciales, claves, información de pago ni datos privados. El portafolio no requiere backend. Los datos de FreelanceFlow Full-Stack se guardan por usuario en SQLite en el servidor; no se reutilizan los datos anteriores de `localStorage` salvo que el usuario los exporte e importe.

## Datos de contacto

Solo se publica información proporcionada para el portafolio. No se incluye número telefónico.
