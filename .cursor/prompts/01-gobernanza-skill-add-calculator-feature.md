# Skill add-calculator-feature

## Descripción

Crea la skill de proyecto que define el flujo obligatorio para añadir features full-stack: backend → test JUnit → service Angular → componente → test.

## Cuándo usar

- **Paso 1** del plan de entrenamiento (acción 4).
- Antes de scaffoldear o cuando quieras estandarizar cómo el agente añade features.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Buen equilibrio para redactar skill estructurada con frontmatter, checklist y referencias cruzadas sin alucinar contratos. |
| **Opus 4.8** | Máxima coherencia con `AGENTS.md` y rules en documentos de gobernanza largos; ideal si la skill debe quedar muy pulida para entrevista. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contratos API y casos límite |
| `@.cursor/rules/backend-java.mdc` | Convenciones Java/Spring |
| `@.cursor/rules/frontend-angular.mdc` | Convenciones Angular |

## Prompt

```
@AGENTS.md @.cursor/rules/backend-java.mdc @.cursor/rules/frontend-angular.mdc

Crea la skill de proyecto en:
`.cursor/skills/add-calculator-feature/SKILL.md`

Requisitos:
1. Es una skill DE PROYECTO (no la copies a ~/.cursor/skills/).
2. Frontmatter con `name: add-calculator-feature` y `description` en tercera persona que incluya triggers como "añadir feature", "nuevo endpoint", "nueva funcionalidad".
3. NO pongas `disable-model-invocation: true` — quiero que el agente pueda descubrirla automáticamente cuando pida añadir features.

Contenido obligatorio de la skill — procedimiento en este orden estricto:
  ① Endpoint backend (controller + service + repository si aplica)
  ② Test JUnit 5 del endpoint (@WebMvcTest)
  ③ Service Angular con HttpClient tipado (interfaces TS)
  ④ Componente UI (Signals, @if/@for, Tailwind)
  ⑤ Test del componente/servicio Angular

La skill debe:
- Referenciar AGENTS.md para contratos API y casos límite
- Referenciar .cursor/rules/ para convenciones (sin Lombok, sin `any`, records, capas)
- Incluir checklist de progreso copiable
- Incluir un ejemplo concreto: "añadir exportación del historial a CSV"
- Indicar qué NO hacer: no saltar tests, no generar código fuera de calculator-backend/ o calculator-frontend/, no usar Lombok ni `any`

NO generes código de aplicación (sin pom.xml, sin componentes, sin controllers). Solo crea el archivo SKILL.md.
Al terminar, confirma la ruta creada y resume el flujo en 5 pasos.
```
