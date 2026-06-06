# Probar skill add-calculator-feature

## Descripción

Verifica que el agente descubre y cita la skill de proyecto antes de implementar una feature (criterio éxito Paso 1).

## Cuándo usar

- Tras crear `.cursor/skills/add-calculator-feature/SKILL.md`.
- Demo entrevista: gobernanza + skill de proyecto.

## Modo recomendado

**Ask mode** o **Agent mode** (solo planificación, sin código).

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Identifica skill/rules y orden de 5 pasos con buena adherencia a gobernanza. |
| **Opus 4.8** | Si la feature es ambigua, razona mejor diseño (p. ej. sin endpoint nuevo). |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Skill a validar |
| `@AGENTS.md` | Contratos |
| `@.cursor/rules/` | Rules |

## Prompt

```
Quiero añadir una nueva feature: botón "duplicar último cálculo" en la calculadora.

Antes de escribir código, dime qué skill y qué rules vas a seguir y en qué orden implementarías los cambios.
```

## Resultado esperado

- Menciona `add-calculator-feature`
- Orden: backend → test JUnit → service Angular → componente → test
- Referencia AGENTS.md (GET history, sin POST /history en v1 si aplica)
