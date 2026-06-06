# Scaffold completo backend + frontend (Paso 2)

## Descripción

Genera la estructura Maven/Angular desde cero con capas, endpoints v1, tests mínimos, H2, virtual threads, Tailwind y proxy.

## Cuándo usar

- **Paso 2** del plan, tras cerrar gobernanza (Paso 1).
- Cuando `calculator-backend/` y `calculator-frontend/` están vacíos o sin scaffold.

## Modo recomendado

**Agent mode** — Review ON.

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Opus 4.8** | Scaffold multi-archivo (Maven + Angular + tests) con máxima coherencia entre capas y `AGENTS.md`. |
| **Composer 2.5** | Optimizado para Agent y edits paralelos en el repo; excelente alternativa nativa de Cursor. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Endpoints, Opción A, ApiError |
| `@.cursor/rules/backend-java.mdc` | Java 21, capas, JUnit 5 |
| `@.cursor/rules/frontend-angular.mdc` | Signals, Tailwind, HttpClient |

## Prompt

```
@AGENTS.md @.cursor/rules/backend-java.mdc @.cursor/rules/frontend-angular.mdc

Scaffold completo del monorepo (carpetas backend y frontend vacías o mínimas).

## BACKEND — calculator-backend/ (Spring Boot 3, Java 21, Maven)

Estructura Maven + Spring Boot desde cero:
- pom.xml, CalculatorApplication.java
- Paquete com.calculator.{controller,service,repository,model,dto,exception}
- Records DTO + ApiErrorResponse (sin Lombok)
- CalculatorService: evaluate (persiste historial si éxito) + getHistory
- CalculatorController: POST /api/calculator/evaluate, GET /api/calculator/history
- GlobalExceptionHandler (@ControllerAdvice) según AGENTS.md
- application.properties: H2 + spring.threads.virtual.enabled=true
- NO POST /api/calculator/history (Opción A)
- Tests @WebMvcTest: evaluate (200, 400, 422) y history (200, vacío)

## FRONTEND — calculator-frontend/ (Angular 17+, standalone)

- angular.json, tsconfig, Tailwind, proxy.conf.json
- models/, CalculatorApiService (evaluate + getHistory)
- Componente calculadora: Signals, @if/@for, Tailwind
- routing básico; sin any; specs mínimos

## Restricciones

- Rutas solo /api/calculator/...
- Código backend solo en calculator-backend/, frontend en calculator-frontend/
- Revisa diffs archivo por archivo

Al terminar: árbol de carpetas y comandos mvn test / npm test / npm start.
```
