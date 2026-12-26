# José Miguel Ruiz Guevara

[Portfolio](https://chemi90.github.io/PortaFolio/) ·
[CV en PDF](./cv-jose-miguel-ruiz-guevara.pdf) ·
[GitHub](https://github.com/Chemi90) ·
[LinkedIn](https://www.linkedin.com/in/josemiguelruizguevara/)

Desarrollador de software embebido y full stack en Atarfe, Granada. En Indra trabajo
en visión industrial con C++ y coordiné el frontend de Revify con React y TypeScript.
También imparto formación en IA y Big Data.

## Aplicaciones propias en producción

| Proyecto | Qué se puede consultar | Tecnologías |
| --- | --- | --- |
| [Mesalia](https://mesalia-nebulasur.netlify.app/) | Carta digital por QR y comandas de sala a cocina. [Tutorial interactivo sin cuenta](https://mesalia-nebulasur.netlify.app/tutorial) | Rust, Axum y PostgreSQL |
| [AppGYM](https://appgymregistro.netlify.app/) | Registro de entrenamientos y estimación nutricional por foto. [Código del portal de entrenadores](https://github.com/Chemi90/front-trainer) | Angular, Java y Quarkus |
| [Ondia](https://ondia.tail6b0bd1.ts.net/) | Reproductor para web y Android con escucha sin conexión y reanudación en el coche. | Kotlin, Android y Android Auto |

## Experiencia y formación

Mi [trayectoria en desarrollo](https://chemi90.github.io/PortaFolio/#experiencia) empezó
en marzo de 2022 en NTT DATA. Después trabajé en SIPADAN, Neotalent Conclusion y Ayesa.
Desde enero de 2026 trabajo en Indra Group.

En [formación](https://chemi90.github.io/PortaFolio/#formacion) se pueden consultar los
certificados de C, C++ y sistemas embebidos (113 h) y de agentes de IA con Python (18 h),
además del título de DAM y la formación en Indra y Columbia+.

## Otros proyectos

| Proyecto | Qué se puede consultar |
| --- | --- |
| [PartePro](https://partepro-three.vercel.app/) | La opción «Explorar demo» permite gestionar solicitudes, presupuestos y partes sin cuenta. [Captura del panel](assets/partepro-1120.webp) · [Repositorio](https://github.com/Chemi90/partepro) |
| [Nébula Sur](https://nebulasur.es/) | Web de servicios en español, inglés e italiano. [Captura de la portada](assets/nebula-1120.webp) · [Repositorio](https://github.com/Chemi90/nebulaSur) |
| [Nébula Platform](https://nebulasur-platform.netlify.app/) | Plataforma de gestión para empresas. Requiere acceso privado. |
| [demoMAGIC](https://github.com/Chemi90/demoMAGIC) | Demo de un asistente comercial con búsqueda híbrida y generación de propuestas. |
| [AppChats](https://github.com/Chemi90/frontTFG) | Cliente web y Android con perfiles de IA e historial de conversaciones. |
| [Gestor E-Learning](https://github.com/Chemi90/gestorE-Learning) | Plataforma de formación en desarrollo, con autenticación y permisos por rol. |

## Desarrollo local

El sitio usa HTML, CSS y JavaScript nativo. Se puede abrir `index.html` directamente o servir la carpeta por HTTP.

```bash
python -m http.server 8080 --bind 127.0.0.1
```

En [localhost](http://127.0.0.1:8080/) y al abrir el archivo local, JavaScript simula
el envío del formulario. En producción, el formulario usa Formspree con un campo
trampa y una pausa de 90 segundos entre envíos correctos.

## Actualización

- El contenido, los enlaces y los datos estructurados están en `index.html`.
- `styles.css` controla la vista en pantalla. `script.js` gestiona la navegación, el
  botón para copiar el correo y el envío del formulario.
- `cv-jose-miguel-ruiz-guevara.pdf` es la versión pública del CV, sin teléfono.
  Cuando cambie, sustituye el archivo y contrasta fechas, cursos y enlaces con la web.
  `print.css` permite imprimir un resumen de la web en dos páginas A4.
- Las capturas se sirven en WebP. La imagen para compartir es `assets/portfolio.jpg`
  de 1200 × 630 píxeles. Al actualizar el contenido, revisa también `sitemap.xml`.
- GitHub Pages sirve la raíz de la rama `main` sin compilación.

## Créditos

Las fuentes [DM Sans](assets/fonts/dmsans-OFL.txt) y [Caveat](assets/fonts/caveat-OFL.txt)
se sirven localmente bajo SIL Open Font License. Los iconos de tecnologías proceden de
[Devicon](https://github.com/devicons/devicon) y conservan su [licencia MIT](assets/tech/LICENSE.txt).
Las vistas previas son capturas de las portadas de Mesalia y AppGYM y de la aplicación
Android de Ondia con una cuenta de demostración.
La [captura original de PartePro](https://github.com/Chemi90/partepro/blob/main/docs/images/partepro-desktop.png) usa los datos ficticios de la demo.

El código y los recursos propios del portfolio no tienen una licencia de código abierto.
