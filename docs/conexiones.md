# Conexiones del Proyecto — Cartelera Digital SENA

## Inventario de servicios

| Servicio | Para qué | Fase | Estado |
|---|---|---|---|
| GitHub | Control de versiones del código | 1 → todas | Conectado |
| MongoDB Atlas | Metadatos de pósters (título, fechas, vigencia) | 2 | Conectado |
| Raspberry Pi (SSH) | Mostrar los pósters en el televisor | 1 | Pendiente: falta el adaptador USB-microSD |

## Skills

| Skill | Qué problema resuelve | Dónde vive | Estado |
|---|---|---|---|
| `poster-sena` | Crear y revisar pósters con el estilo de Betowa, sin repetir las reglas cada vez | `.claude/skills/poster-sena/SKILL.md` | Creada, falta probarla |

Ideas para después:
- `subir-poster`: publicar un póster en la Pi (Fase 1)
- `cerrar-sesion`: actualizar la bitácora y preparar el commit

## Agentes
_(ninguno todavía)_

Ideas para después:
- `revisor-codigo`: revisar el código antes del commit, solo lectura (Fase 2)
- `revisor-pi`: revisar logs y servicios de la Pi (cuando esté instalada)

## Nivel actual de skills/agentes
- Nivel: 1 — en curso
- Construido: `poster-sena`
- Para cerrarlo: probar la skill con un póster real y explicar con mis palabras para qué sirve
