# Calculator — Monorepo

Calculadora web full-stack con historial de operaciones, diseñada como monorepo con gobernanza para desarrollo asistido por agentes (Cursor).

## Descripción general

El proyecto permite evaluar operaciones aritméticas (`+`, `-`, `*`, `/`, `%`) desde una interfaz Angular, persistir cada cálculo exitoso en historial (H2 in-memory) y consultar el historial ordenado por fecha. Incluye contrato de errores HTTP unificado, tests en ambas capas y configuración de Cursor (rules, skills, agents, hooks).

```
┌─────────────────┐     HTTP/JSON      ┌──────────────────┐
│   Angular UI    │ ─────────────────► │   REST API       │
│ calculator-     │                    │ (Controller)     │
│ frontend        │ ◄───────────────── │                  │
└─────────────────┘                    └────────┬─────────┘
                                                │
                                                ▼
                                       ┌──────────────────┐
                                       │     Service      │
                                       └────────┬─────────┘
                                                │
                                                ▼
                                       ┌──────────────────┐
                                       │   Repository     │
                                       │ (H2 in-memory)   │
                                       └──────────────────┘
```

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| **Backend** | Java 21, Spring Boot 3.3, Maven, JPA, H2, JUnit 5 |
| **Frontend** | Angular 17+, TypeScript (strict), Tailwind CSS, Jasmine/Karma |
| **Agentes** | Cursor — rules, skills, subagents, hooks |
| **Workspace** | `calculator.code-workspace` (raíz única del monorepo) |

## Funcionalidades implementadas

### Calculadora (evaluate)

- Operadores: `+`, `-`, `*`, `/`, `%` (módulo / resto de división).
- Ejemplo módulo: `10 % 3` → `1.0`.
- Validación de entrada con `@Valid` (backend) y tipos estrictos (frontend).
- Casos límite:
  - División o módulo por cero → `422` + `DIVISION_BY_ZERO`
  - Overflow → `422` + `OVERFLOW`
  - Operador inválido → `422` + `INVALID_OPERATOR`
  - Validación fallida → `400` + `VALIDATION_ERROR`

### Historial (Opción A)

- Cada `POST /evaluate` **exitoso** persiste automáticamente: `operandA`, `operandB`, `operator`, `result`, `id`, `createdAt`.
- Si el evaluate **falla**, no se crea entrada en historial.
- `GET /history` lista el historial (más reciente primero).
- `POST /history` **no está implementado** en v1 (reservado para v2).

### Interfaz de usuario

- Componente standalone con **Signals** (`operandA`, `operandB`, `operator`, `result`, `error`, `loading`, `history`).
- Control flow nativo Angular 17: `@if`, `@for`, `@empty`.
- Estilos con **Tailwind CSS**.
- Select de operadores incluye `%`.
- Manejo de errores tipado con `ApiError` (sin `any`).

## API REST (v1)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/calculator/evaluate` | Evalúa y persiste en historial si tiene éxito |
| `GET` | `/api/calculator/history` | Lista el historial |

### Ejemplo — evaluate (módulo)

**Request:**

```json
{
  "operandA": 10,
  "operandB": 3,
  "operator": "%"
}
```

**Response (200):**

```json
{
  "result": 1.0
}
```

### Contrato de errores

Shape único para todos los errores:

```json
{
  "code": "DIVISION_BY_ZERO",
  "message": "No se puede dividir por cero"
}
```

Documentación completa en [`AGENTS.md`](AGENTS.md).

## Estructura del proyecto

```
CalculatorCursor/
├── calculator-backend/          # Spring Boot REST API
│   ├── src/main/java/com/calculator/
│   │   ├── controller/          # CalculatorController
│   │   ├── service/             # CalculatorService (lógica + persistencia)
│   │   ├── repository/          # CalculationHistoryRepository (JPA)
│   │   ├── model/               # CalculationEntry (@Entity)
│   │   ├── dto/                 # Records: EvaluateRequest, EvaluateResponse, etc.
│   │   └── exception/           # BusinessException, GlobalExceptionHandler
│   └── src/test/                # JUnit 5 + @WebMvcTest + Mockito
├── calculator-frontend/           # Angular SPA
│   └── src/app/
│       ├── components/calculator/
│       ├── services/            # CalculatorApiService (HttpClient tipado)
│       └── models/              # Interfaces TS + ApiError type guard
├── .cursor/
│   ├── rules/                   # backend-java.mdc, frontend-angular.mdc
│   ├── skills/                  # add-calculator-feature
│   ├── agents/                  # test-fixer, code-reviewer
│   ├── hooks/                   # block-dangerous-shell.js, log-edit.js
│   └── hooks.json
├── AGENTS.md                    # Fuente de verdad: API, arquitectura, errores
├── calculator.code-workspace
└── README.md
```

## Backend (`calculator-backend`)

### Convenciones

- Capas: `controller → service → repository`
- DTOs como **records** Java inmutables (sin Lombok)
- Inyección por constructor
- Virtual threads habilitados (`spring.threads.virtual.enabled=true`)
- H2 in-memory en desarrollo

### Componentes principales

| Clase | Responsabilidad |
|-------|-----------------|
| `CalculatorController` | Expone `POST /evaluate` y `GET /history` |
| `CalculatorService` | Evalúa operaciones, persiste historial tras éxito |
| `CalculationHistoryRepository` | JPA — consulta ordenada por `createdAt` desc |
| `GlobalExceptionHandler` | `@RestControllerAdvice` → contrato `ApiErrorResponse` |

### Tests

- `CalculatorControllerTest` — `@WebMvcTest` (200, 400, 422, history)
- `CalculatorServiceTest` — JUnit 5 + Mockito (módulo, división por cero, persistencia)

## Frontend (`calculator-frontend`)

### Convenciones

- Componentes **standalone**
- TypeScript **strict**, sin `any`
- HttpClient con genéricos tipados
- Proxy en desarrollo: `/api` → `http://localhost:8080`

### Componentes principales

| Archivo | Responsabilidad |
|---------|-----------------|
| `calculator.component.ts` | UI con Signals, llama a evaluate y carga historial |
| `calculator-api.service.ts` | `evaluate()` y `getHistory()` tipados |
| `api-error.model.ts` | Interface `ApiError` + type guard `isApiError` |

### Tests

- `calculator-api.service.spec.ts` — HttpTestingController
- `calculator.component.spec.ts` — evaluate, errores 422, módulo `%`

## Gobernanza Cursor (`.cursor/`)

Configuración para desarrollo asistido por agentes. Detalle en [`AGENTS.md`](AGENTS.md).

### Rules (`.cursor/rules/`)

| Regla | Alcance |
|-------|---------|
| `backend-java.mdc` | Java 21, Spring Boot, capas, records, JUnit 5, rutas `/api/calculator/...` |
| `frontend-angular.mdc` | Angular 17+, Signals, `@if`/`@for`, Tailwind, sin `any`, Jasmine/Karma |

### Skill (`.cursor/skills/add-calculator-feature/`)

Procedimiento end-to-end para nuevas features:

1. Backend (controller + service + repository)
2. Test JUnit 5 (`@WebMvcTest`)
3. Service Angular (HttpClient tipado)
4. Componente UI (Signals, Tailwind)
5. Test frontend (Jasmine)

### Subagentes (`.cursor/agents/`)

| Agente | Uso |
|--------|-----|
| `test-fixer` | Corregir tests fallidos (`mvn test` / `npm test`) hasta green |
| `code-reviewer` | Revisar diffs contra AGENTS.md y rules (P1/P2) |

### Hooks (`.cursor/hooks.json`)

| Hook | Evento | Comportamiento |
|------|--------|----------------|
| `block-dangerous-shell.js` | `beforeShellExecution` | Bloquea `rm -rf`, `format c:`, etc. (`failClosed: true`) |
| `log-edit.js` | `afterFileEdit` | Append a `.cursor/edit-audit.log` (solo ediciones del agente) |

> **Nota:** `afterFileEdit` se dispara cuando el **agente** edita archivos, no en ediciones manuales en el IDE.

### Automations (Cursor)

Automatización configurada en Cursor Cloud para revisión de seguridad continua del repositorio.

| Campo | Valor |
|-------|-------|
| **Nombre** | Scan codebase for vulnerabilities |
| **Estado** | Active |
| **Trigger** | **Push** en rama `master` (cualquier autor) |
| **Modelo** | Composer 2.5 |
| **Tools** | Memories |

**Objetivo:** actuar como revisor de seguridad de aplicaciones del repositorio y detectar vulnerabilidades **validadas** de severidad **medium, high o critical** con un **attack path end-to-end** real.

**Flujo del agente:**

1. Explorar la estructura del repo, puntos de entrada clave y límites de confianza críticos.
2. Buscar de forma amplia superficies de ataque probables:
   - Flujos de autenticación y autorización
   - Handlers de peticiones y puntos de entrada RPC/REST
   - SQL crudo, ejecución de shell, acceso a ficheros y templating
   - Callbacks externos, webhooks y peticiones de red
   - Manejo de secretos y rutas de logging

Se ejecuta automáticamente tras cada **push** a `master`, complementando las rules locales y los hooks del proyecto.

## Requisitos previos

- **Java 21**
- **Maven 3.8+**
- **Node.js 18+** y npm
- **Angular CLI 17** (incluido en devDependencies)

## Cómo ejecutar

### Backend (puerto 8080)

```bash
cd calculator-backend
mvn spring-boot:run
```

### Frontend (puerto 4200, proxy al backend)

```bash
cd calculator-frontend
npm install
npm start
```

Abrir [http://localhost:4200](http://localhost:4200).

### Tests

```bash
# Backend
cd calculator-backend
mvn test

# Frontend
cd calculator-frontend
npm test -- --watch=false --browsers=ChromeHeadless
```

## Workspace

Abrir el monorepo con:

```
calculator.code-workspace
```

Una sola raíz (`Calculator`) incluye backend, frontend, `.cursor/` y `AGENTS.md`.

## `.gitignore`

Ignorados:

- `calculator-frontend/node_modules/`
- `calculator-frontend/.angular/cache/`
- `calculator-backend/target/`

## Documentación de referencia

| Documento | Contenido |
|-----------|-----------|
| [`AGENTS.md`](AGENTS.md) | Arquitectura, endpoints v1, casos límite, contrato de errores, convenciones |
| [`.cursor/rules/backend-java.mdc`](.cursor/rules/backend-java.mdc) | Estándares Java/Spring Boot |
| [`.cursor/rules/frontend-angular.mdc`](.cursor/rules/frontend-angular.mdc) | Estándares Angular/TypeScript |
| [`.cursor/skills/add-calculator-feature/SKILL.md`](.cursor/skills/add-calculator-feature/SKILL.md) | Flujo para añadir features |

## Licencia

Proyecto de scaffold / demostración. Sin licencia explícita.
