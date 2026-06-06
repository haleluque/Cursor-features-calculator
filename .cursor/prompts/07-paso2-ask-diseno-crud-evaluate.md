# Diseño CRUD historial + evaluate (Ask)

## Descripción

Pide un diseño de arquitectura antes de implementar: historial v1 (Read + Create vía evaluate), capas, DTOs, tests y frontend — sin violar rules.

## Cuándo usar

- **Paso 2 acción 1** — Ask mode antes de Agent scaffold.
- Narrativa entrevista: "primero diseño, luego código".

## Modo recomendado

**Ask mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Opus 4.8** | Razonamiento arquitectónico profundo (capas, Opción A, tests) sin escribir código. |
| **Sonnet 4.6** | Respuesta estructurada y rápida para diseño pre-scaffold en entrevista. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contratos y Opción A |
| `@.cursor/rules/` | backend-java + frontend-angular |

## Prompt

```
@AGENTS.md @.cursor/rules/

¿Cómo estructurarías el CRUD de historial y el endpoint evaluate sin violar nuestras rules?

Ten en cuenta:
- Opción A: persistencia en evaluate; sin POST /history en v1
- Capas controller → service → repository
- Contrato ApiError en AGENTS.md
- Records Java, Signals Angular, JUnit 5 por endpoint

NO generes código aún; solo diseño y estructura de paquetes/archivos.
```
