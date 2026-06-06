# Generar README.md del monorepo

## Descripción

Analiza el proyecto completo y genera un `README.md` que documente stack, funcionalidades, API, tests, gobernanza Cursor y cómo ejecutar.

## Cuándo usar

- Tras scaffold + features implementadas.
- Antes de entregar el repo o demo entrevista.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Gemini 3.1 Pro** | Sintetiza repo grande (back, front, `.cursor/`) en README estructurado y completo. |
| **Sonnet 4.6** | Alternativa equilibrada si priorizas tono conciso y alineación con `AGENTS.md`. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contratos y arquitectura |
| `@README.md` | Actualizar si ya existe |
| `@calculator-backend/` | Backend |
| `@calculator-frontend/` | Frontend |
| `@.cursor/` | Rules, skills, agents, hooks |

## Prompt

```
Analiza todo el proyecto y genera un README.md en la raíz donde expliques:

- Descripción y arquitectura (diagrama)
- Stack tecnológico
- Funcionalidades (evaluate, historial Opción A, operadores incl. %)
- API v1 y contrato de errores (resumen + enlace a AGENTS.md)
- Estructura de carpetas backend y frontend
- Gobernanza Cursor: rules, skill, subagentes, hooks
- Requisitos previos y comandos: mvn test, npm test, mvn spring-boot:run, npm start
- .gitignore y workspace

Tono claro en español. NO inventes features no implementadas.
```
