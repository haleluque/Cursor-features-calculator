# TDD RED — operador módulo (%)

## Descripción

Escribe solo tests (JUnit + Jasmine) para el operador `%` que **deben fallar** porque la feature aún no existe. Fase RED del TDD.

## Cuándo usar

- Demo Paso 4 con feature incremental (ej. operador `%`).
- Antes del prompt GREEN + test-fixer.

## Modo recomendado

**Agent mode** — sin implementar producción.

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Codex 5.3** | Especializado en generar tests JUnit/Jasmine correctos y assertions alineadas al contrato. |
| **Sonnet 4.6** | Buen balance si además quieres tests de integración MockMvc/HttpTestingController bien tipados. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Semántica evaluate e historial |
| `@.cursor/rules/` | Convenciones de tests |
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Orden de capas |

## Prompt

```
@AGENTS.md @.cursor/rules/ @.cursor/skills/add-calculator-feature/SKILL.md

Feature: operador módulo `%`.

Fase TDD — RED únicamente: escribe tests que fallen porque la feature NO existe.
NO modifiques código de producción.

## Backend
- Crear CalculatorServiceTest (Mockito): 10 % 3 → 1.0; 10 % 0 → DivisionByZeroException; verify save solo en éxito
- Añadir en CalculatorControllerTest: evaluate_modulo_returns200 con operator "%"

## Frontend
- calculator.component.spec.ts: evaluate modulo, body con operator '%'

NO añadas '%' a operators ni HTML aún (el test puede .set('%')).

Ejecuta mvn test y npm test y confirma fallos esperados.
```
