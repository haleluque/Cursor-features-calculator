# Bucle tests completo (Paso 4 plan)

## Descripción

Prompt genérico del plan: ampliar tests de CalculadoraService (casos límite) + componente Angular, ejecutar suites y delegar en subagentes.

## Cuándo usar

- **Paso 4 acción 2** del plan original.
- Cuando no uses el flujo TDD por feature (modulo) y quieras ampliar cobertura general.

## Modo recomendado

**Agent mode** — Review ON, auto-run terminal.

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Opus 4.8** | Bucle autónomo tests → fix → re-run con casos límite en service y componente. |
| **Composer 2.5** | Ideal para Agent con terminal y delegación repetida a `test-fixer` / `code-reviewer`. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Casos límite |
| `@.cursor/agents/test-fixer.md` | Fix hasta green |
| `@.cursor/agents/code-reviewer.md` | Review final |
| `@.cursor/rules/` | Estándares de tests |

## Prompt

```
@AGENTS.md @.cursor/rules/ @.cursor/agents/test-fixer.md @.cursor/agents/code-reviewer.md

Escribe tests JUnit 5 para CalculatorService (casos límite incluidos: división por cero, overflow, operador inválido)
y refuerza tests del componente Angular.

Ejecuta mvn test en calculator-backend y npm test en calculator-frontend.

Si falla, delega en el subagente test-fixer e itera hasta green.

Cuando esté green, invoca code-reviewer sobre @recent changes.

Resume: tests añadidos, resultado de suites, P1/P2 del reviewer.
```
