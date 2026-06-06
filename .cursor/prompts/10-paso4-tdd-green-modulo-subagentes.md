# TDD GREEN — módulo (%) + subagentes

## Descripción

Implementa el operador `%` tras tests RED, ejecuta suites, delega en **test-fixer** si fallan y **code-reviewer** al quedar green.

## Cuándo usar

- Tras prompt 09 (RED) con tests rojos confirmados.
- Demo del bucle autónomo Paso 4.

## Modo recomendado

**Agent mode** — Review ON, terminal permitida.

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Opus 4.8** | Implementación + delegación a subagentes + iteración hasta green en back y front. |
| **Composer 2.5** | Flujo Agent autónomo con terminal y multi-archivo; alternativa nativa muy capaz. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Operadores y errores |
| `@.cursor/agents/test-fixer.md` | Fix iterativo |
| `@.cursor/agents/code-reviewer.md` | Review P1/P2 |
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Flujo 5 pasos |

## Prompt

```
@AGENTS.md @.cursor/rules/ @.cursor/agents/test-fixer.md @.cursor/agents/code-reviewer.md

Feature: operador módulo `%`. Tests RED ya existen.

Implementa:
- Backend: case "%" en CalculatorService; operandB==0 → DivisionByZeroException
- Frontend: '%' en operators y select HTML

1. mvn test en calculator-backend
2. npm test en calculator-frontend
3. Si falla → delega en subagente test-fixer hasta green
4. Cuando green → invoca code-reviewer sobre @recent changes

Actualiza AGENTS.md brevemente si falta documentar %.

No terminar hasta ambas suites green.
```
