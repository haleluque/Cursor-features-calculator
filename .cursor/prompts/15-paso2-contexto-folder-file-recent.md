# Contexto @folder @file @recent (Paso 2)

## Descripción

Practica el uso de contexto explícito en Cursor tras el scaffold: carpeta, archivo y cambios recientes.

## Cuándo usar

- **Paso 2 acción 6** del plan.
- Para cerrar el Paso 2 al 100% del checklist.

## Modo recomendado

**Ask mode** — tres prompts separados o uno combinado.

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Gemini 3 Flash** | Consultas ligeras sobre estructura de carpetas/archivos; respuesta rápida y barata. |
| **Sonnet 4.6** | Si necesitas análisis más profundo de gaps post-scaffold en `@recent changes`. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@folder calculator-frontend/src/app` | Vista frontend |
| `@CalculatorController.java` | Endpoint backend |
| `@recent changes` | Diff del scaffold |

## Prompts

### A — @folder

```
@folder calculator-frontend/src/app

¿Qué componentes, servicios y models hay? ¿Qué falta para conectar con el backend?
```

### B — @file

```
@CalculatorController.java

¿Qué endpoints expone y qué validación tiene la entrada?
```

### C — @recent changes

```
@recent changes

¿Qué acabas de generar en el scaffold y qué falta para el Paso 3 (Tab, Inline Edit, @Docs)?
```
