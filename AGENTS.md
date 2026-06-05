# Calculator Workspace — Agent Guide

Monorepo con backend Spring Boot y frontend Angular.

## Estructura

```
calculator-workspace/
├── calculator-backend/   # Spring Boot 3, Java 21
├── calculator-frontend/  # Angular 17+
├── .cursor/
│   ├── rules/            # Reglas por stack/capa
│   ├── agents/           # Agentes personalizados
│   └── hooks.json        # Hooks del proyecto
├── AGENTS.md
└── calculator.code-workspace
```

## Arquitectura

```
┌─────────────────┐     HTTP/JSON      ┌──────────────────┐
│   Angular UI    │ ─────────────────► │   REST API       │
│ (calculator-    │                    │ (Controller)     │
│  frontend)      │ ◄───────────────── │                  │
└─────────────────┘                    └────────┬─────────┘
                                                │
                                                ▼
                                       ┌──────────────────┐
                                       │     Service      │
                                       │ (lógica negocio) │
                                       └────────┬─────────┘
                                                │
                                                ▼
                                       ┌──────────────────┐
                                       │   Repository     │
                                       │ (persistencia)   │
                                       └──────────────────┘
```

Flujo por operación:

1. **Angular UI** — formulario, validación local, llamadas tipadas con `HttpClient`.
2. **REST API** — expone endpoints bajo `/api/calculator/...`, valida entrada (`@Valid`), mapea DTOs.
3. **Service** — evalúa la operación (`+`, `-`, `*`, `/`, `%`), aplica reglas de negocio (división o módulo por cero, overflow) y, **tras éxito**, persiste en historial en la misma orquestación/transacción (`@Transactional` si aplica).
4. **Repository** — persiste entradas invocadas desde `evaluate` y consulta el historial para `GET /history` (H2 in-memory en desarrollo).

## Endpoints (v1)

Persistencia automática: cada `POST /evaluate` exitoso guarda en historial; no hay endpoint de alta manual en v1.

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/calculator/evaluate` | Evalúa la operación, devuelve el resultado y persiste en historial si tiene éxito. |
| `GET` | `/api/calculator/history` | Lista el historial de cálculos (orden reciente primero). |

### POST /api/calculator/evaluate

Evalúa la operación y devuelve `{ "result": number }`.

**Operadores soportados:** `+`, `-`, `*`, `/`, `%`

- `%` = resto de división (módulo): `operandA % operandB` (p. ej. `10 % 3` → `1.0`).

Tras **éxito**, persiste automáticamente en historial: `operandA`, `operandB`, `operator`, `result`, `id`, `createdAt` (Opción A).

Si **falla** (división o **módulo por cero**, overflow, operador inválido, validación) → **no persiste** en historial; solo respuesta de error HTTP.

**Request (ejemplo — división):**

```json
{
  "operandA": 10,
  "operandB": 2,
  "operator": "/"
}
```

**Response (éxito — división):**

```json
{
  "result": 5.0
}
```

**Request (ejemplo — módulo):**

```json
{
  "operandA": 10,
  "operandB": 3,
  "operator": "%"
}
```

**Response (éxito — módulo):**

```json
{
  "result": 1.0
}
```

### GET /api/calculator/history

**Response (ejemplo):**

```json
[
  {
    "id": "uuid-1",
    "operandA": 10,
    "operandB": 2,
    "operator": "/",
    "result": 5.0,
    "createdAt": "2026-06-05T12:00:00Z"
  },
  {
    "id": "uuid-2",
    "operandA": 10,
    "operandB": 3,
    "operator": "%",
    "result": 1.0,
    "createdAt": "2026-06-05T12:05:00Z"
  }
]
```

### Fuera de alcance v1

- `POST /api/calculator/history` — **reservado para v2** (importación manual, corrección admin, etc.). No implementar ni documentar como endpoint activo en el scaffold inicial.

## Casos límite

| Caso | Comportamiento esperado |
|------|-------------------------|
| **División o módulo por cero** | Con operador `/` o `%`, si `operandB == 0` → `422` + `DIVISION_BY_ZERO`; no devolver `Infinity` ni `NaN`. |
| **Módulo (`%`)** | Resto de división: `10 % 3` → `1.0`; persiste en historial si el evaluate tiene éxito (Opción A). |
| **Overflow** | Detectar resultado fuera de rango (`double`); responder `422` + `OVERFLOW` en lugar de valor incorrecto silencioso. |
| **Operador inválido** | `422` + `INVALID_OPERATOR` (operador distinto de `+`, `-`, `*`, `/`, `%`). |
| **Operandos no numéricos** | `400` + `VALIDATION_ERROR` en capa API antes de llegar al service. |
| **Evaluate fallido** | Error HTTP correspondiente; **sin** entrada nueva en historial. |

El frontend debe mostrar estos errores al usuario sin usar `any` en el manejo de respuestas de error. Usar el contrato definido en la sección siguiente.

## Contrato de errores HTTP (v1)

Shape **único** para todos los errores de la API v1. Mismo JSON en backend y frontend desde el scaffold.

### Cuerpo JSON

```json
{
  "code": "DIVISION_BY_ZERO",
  "message": "No se puede dividir por cero"
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `code` | `string` | Identificador estable en `SCREAMING_SNAKE_CASE` (p. ej. `DIVISION_BY_ZERO`). |
| `message` | `string` | Texto legible para mostrar en UI o logs. |

- `Content-Type`: `application/json`
- El cuerpo de error va en el **body** de la respuesta HTTP (no en headers custom).

### Códigos v1 y status HTTP

| HTTP | `code` | Cuándo |
|------|--------|--------|
| `400` | `VALIDATION_ERROR` | Fallo de `@Valid`, JSON malformado, operandos no numéricos o campos obligatorios ausentes. |
| `422` | `DIVISION_BY_ZERO` | Divisor igual a cero en `/` o `%`. |
| `422` | `OVERFLOW` | Resultado fuera de rango representable. |
| `422` | `INVALID_OPERATOR` | Operador no soportado o no reconocido. |

Los casos de **Casos límite** deben mapear a estos códigos; no inventar shapes distintos por endpoint.

**Ejemplo — división o módulo por cero (`422`):**

```json
{
  "code": "DIVISION_BY_ZERO",
  "message": "No se puede dividir por cero"
}
```

**Ejemplo — validación (`400`):**

```json
{
  "code": "VALIDATION_ERROR",
  "message": "operandA must not be null"
}
```

### Backend (Spring Boot)

- Record inmutable, p. ej. `ApiErrorResponse(String code, String message)`.
- `@ControllerAdvice` centralizado: traduce excepciones de negocio y errores de validación al shape anterior.
- Sin Lombok; ver `.cursor/rules/backend-java.mdc`.

### Frontend (Angular)

- Interface TypeScript compartida, p. ej. `ApiError { code: string; message: string }` en `src/app/models/`.
- En errores HTTP, leer `error.error` tipado como `ApiError` (con type guard si hace falta); **prohibido `any`**.
- Mostrar `message` en UI; usar `code` para lógica condicional si aplica.
- Ver `.cursor/rules/frontend-angular.mdc`.

## Reglas de Cursor

| Área | Regla | Alcance |
|------|-------|---------|
| Backend Java | `.cursor/rules/backend-java.mdc` | `calculator-backend/**/*.java` |
| Frontend Angular | `.cursor/rules/frontend-angular.mdc` | `calculator-frontend/**/*.{ts,html,scss,css}` |

## Convenciones generales

- **Operadores v1:** documentados en `POST /evaluate`: `+`, `-`, `*`, `/`, `%`
- **Opción A (historial):** persistencia automática en `POST /evaluate`; `POST /history` fuera de alcance v1
- Cambios de backend solo en `calculator-backend/`
- Cambios de frontend solo en `calculator-frontend/`
- Configuración de Cursor (rules, agents, hooks) en `.cursor/` en la raíz del monorepo
- No duplicar `.cursor/` dentro de subproyectos
