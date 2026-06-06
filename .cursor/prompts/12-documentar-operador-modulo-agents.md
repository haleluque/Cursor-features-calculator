# Documentar operador % en AGENTS.md

## Descripción

Completa AGENTS.md con ejemplos JSON, casos límite y contrato de errores para el operador módulo `%` (ya implementado en código).

## Cuándo usar

- Tras implementar `%` si code-reviewer marca P2 por documentación incompleta.
- Antes de commit/PR de la feature módulo.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Actualización documental precisa (ejemplos JSON, tablas casos límite) sin tocar código. |
| **GPT-5.5** | Síntesis clara de comportamiento implementado ↔ contrato en `AGENTS.md`. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Documento a actualizar |
| `@calculator-backend/.../CalculatorService.java` | Comportamiento real |
| `@calculator-frontend/.../calculator.component.ts` | UI operators |

## Prompt

```
@AGENTS.md @calculator-backend/src/main/java/com/calculator/service/CalculatorService.java @calculator-frontend/src/app/components/calculator/calculator.component.ts

Actualiza AGENTS.md para documentar completamente el operador `%`:

- Lista operadores: +, -, *, /, %
- Ejemplo request/response módulo (10 % 3 → 1.0)
- Historial con ejemplo operator "%"
- Casos límite: módulo por cero = mismo DIVISION_BY_ZERO que /
- Contrato errores: DIVISION_BY_ZERO aplica a / y %

Modifica SOLO AGENTS.md.

Al terminar: secciones tocadas y lista final de operadores.
```
