# Opción A — persistencia en evaluate

## Descripción

Cierra la decisión de diseño del historial: `POST /evaluate` persiste automáticamente; `POST /history` queda fuera de v1.

## Cuándo usar

- Tras definir AGENTS.md con ambigüedad en `POST /history`.
- Antes del scaffold para que backend/frontend no expongan CRUD manual de historial.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Documenta decisiones de diseño (Opción A) con claridad y sin contradecir secciones existentes. |
| **GPT-5.5** | Bueno para reescribir tablas de endpoints y flujos en `AGENTS.md` de forma consistente. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Endpoints y flujo |
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Referencia Opción A |
| `@.cursor/rules/backend-java.mdc` | Nota de persistencia |

## Prompt

```
@AGENTS.md @.cursor/skills/add-calculator-feature/SKILL.md @.cursor/rules/backend-java.mdc

Tarea: cerrar la decisión de diseño del historial — Opción A.

## Decisión (obligatoria)

**Opción A:** `POST /api/calculator/evaluate` evalúa Y persiste automáticamente en el historial cada cálculo exitoso.

- `POST /api/calculator/history` **NO forma parte de la API v1**
- Reservar `POST /history` solo para v2 futura — documentar como "fuera de alcance v1"

## Comportamiento a documentar en AGENTS.md

1. POST /evaluate: tras éxito persiste en historial; si falla NO persiste
2. GET /history: lista (más reciente primero)
3. Quitar POST /history de endpoints activos; sección "Fuera de alcance v1"
4. Actualizar flujo por operación en Arquitectura

## Otros archivos (solo gobernanza)

5. Actualizar `.cursor/skills/add-calculator-feature/SKILL.md` — persistir vía evaluate, no POST /history
6. Una línea en `backend-java.mdc` sobre Opción A si aplica

## Restricciones

- NO generar código de aplicación
- Rutas solo /api/calculator/...

Al terminar, lista endpoints v1 activos.
```
