# Evaluación Paso 1 — criterios de éxito

## Descripción

Audita si la gobernanza está lista para el Paso 2 (scaffold) usando los criterios explícitos del plan de entrenamiento.

## Cuándo usar

- Antes de ejecutar el prompt **06-paso2-scaffold-completo**.
- Demo entrevista: checklist verificable.

## Modo recomendado

**Ask mode** o **Agent mode** (solo análisis, sin código).

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Checklist verificable contra criterios del plan; ideal en Ask mode. |
| **GPT-5.5** | Bueno para auditar coherencia entre múltiples archivos de gobernanza. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contratos API |
| `@.cursor/rules/` | Rules backend + frontend |
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Skill de features |

## Prompt

```
@AGENTS.md @.cursor/rules/ @.cursor/skills/add-calculator-feature/SKILL.md

Evalúa el Paso 1: ¿está todo listo para pasar al Paso 2?

Criterio de éxito:
  [ ] Rules en .cursor/rules/ (NO .cursorrules legacy)
  [ ] AGENTS.md describe contratos API
  [ ] Skill existe y el agente la menciona cuando pides "añadir feature"

Responde con checklist [✅]/[❌], gaps concretos y veredicto: LISTO / NO LISTO.

NO generes código de aplicación.
```

## Resultado esperado

- Veredicto claro
- Si NO LISTO: acciones mínimas para cerrar Paso 1
