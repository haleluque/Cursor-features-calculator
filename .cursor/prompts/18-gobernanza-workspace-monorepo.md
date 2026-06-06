# Configurar calculator.code-workspace

## Descripción

Configura el workspace multi-carpeta (o raíz única) para ver backend, frontend, `.cursor/` y `AGENTS.md` en el explorador.

## Cuándo usar

- Tras crear la estructura del monorepo.
- Cuando faltan carpetas en el explorador de VS Code/Cursor.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Edición precisa de JSON en `.code-workspace` y documentación del layout. |
| **Codex 5.3** | Tarea mecánica de configuración; respuesta directa sin over-engineering. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@calculator.code-workspace` | Archivo a editar |
| `@AGENTS.md` | Documentación del layout |

## Prompt

```
@calculator.code-workspace @AGENTS.md

Ajusta calculator.code-workspace:

Opción A (recomendada): una sola raíz del monorepo
{
  "name": "Calculator",
  "path": "."
}

Debe incluir en el árbol: calculator-backend/, calculator-frontend/, .cursor/, AGENTS.md.

NO dupliques carpetas como raíces separadas si ya están dentro de ".".

Confirma el JSON final y cómo recargar el workspace (Reload Window).
```
