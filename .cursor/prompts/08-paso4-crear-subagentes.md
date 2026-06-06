# Crear subagentes test-fixer y code-reviewer

## Descripción

Crea los subagentes custom del Paso 4 en `.cursor/agents/` con frontmatter, system prompt ampliado y referencias a gobernanza.

## Cuándo usar

- **Paso 4 acción 1** del plan de entrenamiento.
- Antes del bucle TDD autónomo con delegación a subagentes.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Redacta system prompts de subagentes concisos con `description` accionables y triggers. |
| **GPT-5.5** | Bueno para definir flujos (test-fixer loop, P1/P2 del reviewer) en markdown. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contratos API |
| `@.cursor/rules/` | Estándares a respetar al fix/review |
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Flujo de features |

## Prompt

```
@AGENTS.md @.cursor/rules/ @.cursor/skills/add-calculator-feature/SKILL.md

Crea dos subagentes de proyecto en `.cursor/agents/`:

## 1. test-fixer.md
- name: test-fixer
- description: Corrige tests fallidos (mvn test / npm test). Usar proactivamente. Corrige código fuente, no tests salvo test mal escrito. Itera hasta green.
- Cuerpo: flujo logs → fix → re-run; comandos mvn/npm; respeta AGENTS.md y rules

## 2. code-reviewer.md
- name: code-reviewer
- description: Revisa diff vs AGENTS.md y .cursor/rules/. Usar tras cambios o antes de commit. Lista P1/P2.
- Cuerpo: checklist gobernanza; salida ## P1 / ## P2 / ## OK

Solo archivos en .cursor/agents/. NO código de aplicación.

Al terminar: rutas creadas y ejemplo de invocación en prompt Paso 4.
```
