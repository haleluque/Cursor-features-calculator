---
name: add-calculator-feature
description: >-
  Implementa nuevas funcionalidades end-to-end en el monorepo Calculator (Spring Boot +
  Angular) siguiendo capas, tests y contratos API. Usar cuando el usuario pida añadir feature,
  nueva funcionalidad, nuevo endpoint, extender la calculadora, integrar UI con backend o
  ampliar el historial/evaluate.
---

# Add Calculator Feature

Skill de **proyecto** (`.cursor/skills/`). No copiar a `~/.cursor/skills/`.

## Fuentes de verdad

Antes de escribir código, leer y respetar:

| Documento | Qué aporta |
|-----------|------------|
| [`AGENTS.md`](../../AGENTS.md) | Arquitectura, contratos API (`/api/calculator/...`), casos límite (división por cero, overflow) |
| [`.cursor/rules/backend-java.mdc`](../rules/backend-java.mdc) | Java 21, Spring Boot 3, capas, records, sin Lombok, JUnit 5 |
| [`.cursor/rules/frontend-angular.mdc`](../rules/frontend-angular.mdc) | Angular 17+, Signals, `@if`/`@for`, Tailwind, HttpClient tipado, sin `any`, Jasmine/Karma |

## Procedimiento obligatorio (orden estricto)

No reordenar pasos. No avanzar al siguiente hasta completar el anterior.

### ① Endpoint backend (controller + service + repository si aplica)

- Ubicación: **solo** `calculator-backend/`
- Capas: `controller → service → repository`
- Rutas bajo `/api/calculator/...` (alineado con `AGENTS.md`)
- **Opción A (historial):** operaciones que calculen deben persistir vía `evaluate` (orquestación en el service + repository), no vía `POST /history` — ver `AGENTS.md`
- DTOs como **records** Java inmutables; **sin Lombok**
- Validación con `@Valid`; errores de negocio (overflow, división por cero, etc.) según tabla de casos límite en `AGENTS.md`
- Inyección por constructor

### ② Test JUnit 5 del endpoint (`@WebMvcTest`)

- Ubicación: `calculator-backend/src/test/...`
- Un test por endpoint nuevo como mínimo
- Cubrir: caso feliz, validación de entrada (400), error de negocio relevante (4xx)
- Mock del service; no saltar este paso

### ③ Service Angular con HttpClient tipado (interfaces TS)

- Ubicación: **solo** `calculator-frontend/`
- Interfaces/types en `src/app/models/` para request/response
- Servicio injectable (`providedIn: 'root'`) con `get<T>` / `post<T>` tipados
- **Prohibido `any`**; mapear errores HTTP a mensajes de usuario
- Proxy/base URL coherente con `/api/calculator/...`

### ④ Componente UI (Signals, `@if`/`@for`, Tailwind)

- Standalone component; estado con **Signals** (`signal`, `computed`)
- Control flow nativo: `@if`, `@for`, `@empty` — no `*ngIf` / `*ngFor`
- Estilos con **Tailwind CSS**
- Mostrar estados: carga, éxito, error (incl. casos límite del backend)

### ⑤ Test del componente o servicio Angular

- Ubicación: `*.spec.ts` junto al archivo probado
- Jasmine + Karma; `HttpTestingController` para servicios HTTP
- Cubrir: caso feliz, error HTTP, estado de UI relevante
- No saltar este paso

## Checklist de progreso (copiar y marcar)

```markdown
## Feature: [nombre de la feature]

- [ ] ① Backend — controller + service (+ repository si aplica)
- [ ] ① Backend — records/DTOs y manejo de casos límite según AGENTS.md
- [ ] ② Backend — test `@WebMvcTest` (feliz + 400 + error negocio)
- [ ] ③ Frontend — interfaces TS + servicio HttpClient tipado
- [ ] ④ Frontend — componente standalone (Signals, @if/@for, Tailwind)
- [ ] ⑤ Frontend — spec Jasmine (servicio y/o componente)
- [ ] Verificado — código solo en `calculator-backend/` y `calculator-frontend/`
- [ ] Verificado — sin Lombok, sin `any`
```

## Ejemplo concreto: exportación del historial a CSV

**Petición del usuario:** «Añadir exportación del historial a CSV»

### ① Backend

- Nuevo endpoint: `GET /api/calculator/history/export` (o `POST` si requiere filtros en body)
- **Controller:** devuelve `Content-Type: text/csv` o JSON con URL/base64 según diseño acordado
- **Service:** obtiene historial vía repository, serializa filas CSV (cabecera: id, operandA, operandB, operator, result, createdAt)
- **Repository:** reutilizar consulta de historial existente; no duplicar persistencia
- Casos límite: historial vacío → CSV con solo cabecera o `404`/`204` documentado en respuesta

### ② Test backend

- `@WebMvcTest` del controller de export
- Tests: historial con datos → 200 + cuerpo CSV; historial vacío; error de servicio → 5xx

### ③ Frontend service

- Interface `HistoryExportResponse` o uso de `Blob` tipado
- Método `exportHistory(): Observable<Blob>` con `HttpClient.get` + `responseType: 'blob'`

### ④ UI

- Botón «Exportar CSV» en vista de historial (Tailwind)
- Signal `exporting = signal(false)`; `@if (exporting())` spinner; `@if (error())` mensaje
- Descarga con `URL.createObjectURL` + anchor temporal

### ⑤ Test frontend

- Spec del servicio: verifica GET, headers y blob recibido
- Spec del componente: click en export dispara servicio; muestra error si falla

## Qué NO hacer

| Prohibido | Motivo |
|-----------|--------|
| Saltarse tests (pasos ② y ⑤) | Cobertura mínima obligatoria por reglas del proyecto |
| Código fuera de `calculator-backend/` o `calculator-frontend/` | Convención del monorepo (`AGENTS.md`) |
| Lombok (`@Data`, `@Builder`, etc.) | Regla backend — usar records |
| TypeScript `any` | Regla frontend — usar interfaces y `unknown` + guards |
| `*ngIf`, `*ngFor` en código nuevo | Usar control flow `@if` / `@for` |
| Inventar rutas API distintas a `/api/calculator/...` sin actualizar `AGENTS.md` | Contrato único documentado |
| Exponer o usar `POST /api/calculator/history` en v1 | Fuera de alcance — persistir solo vía `evaluate` (Opción A) |
| Lógica de negocio en controllers o componentes | Pertenece al service (backend/frontend según capa) |

## Cierre

Al terminar los 5 pasos, resumir al usuario: endpoints añadidos, archivos tocados, tests añadidos y cómo probar manualmente (backend + UI).
