# Bitácora — Cartelera Digital SENA

## Sesión 1 — 2026-12-15

### Qué hicimos
- Inicializamos el repo local y lo conectamos a GitHub
- Creamos la estructura `docs/` con `bitacora.md` y `conexiones.md`
- Definimos los servicios iniciales: GitHub (ya) y MongoDB Atlas (Fase 2)

### Qué aprendí
- `git init` + `git remote add origin` para conectar local con remoto
- Conventional commits: `chore:` para configuración, `feat:` para funcionalidad nueva
- `bitacora.md` = diario de aprendizaje; `conexiones.md` = inventario de servicios

### Siguiente paso
- Fase 1, Paso 1: grabar Raspberry Pi OS en la SD y habilitar SSH


## Sesión 2 — 2026-12-15

### Qué hicimos
- Saltamos Fase 1 temporalmente (falta adaptador USB-microSD)
- Arrancamos Fase 2: estructura monorepo `api/` y `client/`
- API Node.js con ES Modules, MongoDB Atlas conectado
- CRUD de pósters con arquitectura modular (`modules/posters/`)
- Servidor corriendo en `http://localhost:3000/api/posters`

### Qué aprendí
- `import` vs `require`: ES Modules vs CommonJS
- Node 22 carga `.env` nativo con `--env-file=.env` (sin dotenv)
- Arquitectura por módulos vs por capas
- Schema de Mongoose con `timestamps` y campos requeridos/opcionales

### Siguiente paso
- Probar endpoint POST con Postman/Thunder Client
- Subida de imágenes al servidor


## Sesión 3 — 2026-12-16

### Qué hicimos
- Middleware global de errores (`middlewares/errorHandler.js`): 400 si los datos son inválidos, 500 si falla el servidor
- Subida de imágenes con Multer (`middlewares/upload.js`): nombre con UUID y máximo 5 MB
- Fotos publicadas en `/uploads` con `express.static`
- Borrado de la foto cuando falla la validación o se elimina el póster
- `PUT` con validación y 404 si el póster no existe
- Script `dev` con `--watch` para que la API se reinicie sola
- Revisión del estilo visual de Betowa como base para los pósters
- Primera skill creada: `poster-sena` (falta probarla)

### Qué aprendí
- El `errorHandler` va al final: Express busca el manejador de errores de ahí hacia abajo
- JSON no lleva archivos; para eso se usa `multipart/form-data`, y Multer lo procesa
- El orden en la ruta importa: `upload.single("imagen")` va antes del controller
- Mongo y el disco no se sincronizan solos: si no se borra la foto, queda huérfana
- Mongoose valida con `save()`, pero `findByIdAndUpdate` necesita `runValidators: true`
- Los nombres de los campos distinguen mayúsculas: `fechafin` no es `fechaFin`
- `path`, `crypto` y `fs` vienen con Node; `unlink` borra un archivo
- La `description` de una skill le dice a Claude cuándo usarla

### Decisiones
- Imágenes en el disco del servidor (`uploads/`), para no depender de internet al mostrarlas
- Pósters con estilo Betowa: degradado morado-azul-turquesa, franja verde de datos y QR en vez de botón

### Pendiente
- Agregar `cupos` e `inscripciones` al modelo: el póster de ejemplo los usa y el esquema no los tiene
- Decidir si `modalidad` se limita a una lista de valores
- Conseguir el logo oficial del SENA y fotos sin fondo
- Decidir cómo hacer la pantalla del televisor (Vite, Lovable o ambos)
- Fase 1 en pausa: falta el adaptador USB-microSD

### Siguiente paso
- Probar `poster-sena` con Mantenimiento Electromecánico Industrial
- Responder: ¿qué diferencia hay entre una skill y pegar las reglas en el chat cada vez?
- Empezar la pantalla React en `client/`
