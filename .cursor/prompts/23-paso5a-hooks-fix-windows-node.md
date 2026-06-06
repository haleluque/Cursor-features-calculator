# Hooks — fix Windows (Node.js)

## Descripción

Corrige hooks que no ejecutan en Windows (bash no disponible): migrar a scripts Node y validar `edit-audit.log`.

## Cuándo usar

- Tras **13-paso5a-hooks-seguridad-audit** si `.cursor/edit-audit.log` no se crea.
- Cuando `beforeShellExecution` bloquea toda la shell (`failClosed` + script sin salida).

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Codex 5.3** | Migración a scripts Node, JSON stdin/stdout y compatibilidad Windows. |
| **Sonnet 4.6** | Depuración de `failClosed`, paths en `hooks.json` y pruebas del audit log. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@.cursor/hooks.json` | Comandos de hooks |
| `@.cursor/hooks/log-edit.js` | Script audit |
| `@.cursor/hooks/block-dangerous-shell.js` | Script seguridad |

## Prompt

```
Los hooks afterFileEdit / beforeShellExecution no funcionan en Windows:
- .cursor/edit-audit.log no se crea
- failClosed bloquea la terminal si el .sh falla

Corrige:
1. hooks.json → usar `node .cursor/hooks/log-edit.js` y `node .cursor/hooks/block-dangerous-shell.js`
2. Scripts Node: leer stdin JSON, parser robusto (file_path, workspace_roots)
3. log-edit → append a .cursor/edit-audit.log (ruta relativa al repo)
4. block-dangerous-shell → deny rm -rf, format c:, etc.

Recuerda: afterFileEdit solo se dispara con ediciones del **agente**, no manuales.

Prueba manual con echo JSON | node .cursor/hooks/log-edit.js
Indica si hace falta Reload Window.
```
