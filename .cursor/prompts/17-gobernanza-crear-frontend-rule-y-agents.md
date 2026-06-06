# Crear frontend-angular.mdc y AGENTS.md inicial

## Descripción

Arranca la gobernanza del monorepo: rule Angular, guía `AGENTS.md` con arquitectura, endpoints v1 y casos límite. Sin código de aplicación.

## Cuándo usar

- **Inicio del Paso 1**, cuando solo existe `backend-java.mdc` o el repo está vacío de gobernanza.
- Antes de crear la skill `add-calculator-feature`.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Opus 4.8** | Crear `AGENTS.md` inicial + rule Angular alineada con backend-java en un solo paso coherente. |
| **Sonnet 4.6** | Alternativa rápida si el borrador de endpoints y casos límite ya está definido. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@.cursor/rules/backend-java.mdc` | Alinear tono, rutas y convenciones Java |
| `@AGENTS.md` | Referencia si ya existe borrador |

## Prompt

```
Crea `.cursor/rules/frontend-angular.mdc` con:
- Angular 17+, Signals, Control Flow (@if, @for)
- Prohibido `any` en TypeScript
- Tailwind CSS, HttpClient tipado
- Tests con Jasmine/Karma

Crea `AGENTS.md` en la raíz con:
- Diagrama textual: Angular UI → REST API → Service → Repository
- Endpoints: POST /api/calculator/evaluate, GET /api/calculator/history
- Casos límite: división por cero, overflow
- Mismo tono y estructura que backend-java.mdc

NO generes código de aplicación (sin pom.xml, sin componentes, sin controllers).
```
