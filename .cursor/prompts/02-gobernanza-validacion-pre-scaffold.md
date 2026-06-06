# Validación pre-scaffold (Paso 1.6)

## Descripción

Revisa que la gobernanza (AGENTS.md, rules, skill) esté completa antes de generar código de aplicación. No scaffoldea; solo audita y lista gaps.

## Cuándo usar

- Al cerrar el **Paso 1** del plan.
- Antes del **Paso 2** (scaffold) para confirmar que no falta nada.

## Modo recomendado

**Ask mode** o **Agent mode** (sin pedir generación de código).

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Auditoría precisa de gaps entre AGENTS.md, rules y skill; responde bien en Ask sin generar código. |
| **GPT-5.5** | Alternativa sólida para checklist estructurado y comparación de contratos API. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contratos API, historial, errores |
| `@.cursor/rules/` | Rules backend y frontend |
| `@.cursor/skills/add-calculator-feature/SKILL.md` | Flujo de features |

## Prompt

```
@AGENTS.md @.cursor/rules/ @.cursor/skills/add-calculator-feature/SKILL.md

Lee AGENTS.md, las rules en .cursor/rules/ y la skill add-calculator-feature.

Responde:
1. ¿Falta algo antes de scaffoldear el proyecto (Paso 2)?
2. ¿Los endpoints en AGENTS.md coinciden con las convenciones de backend-java.mdc?
3. ¿La skill cubre el flujo backend → test JUnit → service Angular → componente → test?
4. Checklist del Paso 1 con [✅] o [❌] por ítem.

NO generes código de aplicación aún.
```
