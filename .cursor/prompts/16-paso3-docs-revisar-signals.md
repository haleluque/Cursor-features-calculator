# Revisar Signals con @Docs (Paso 3)

## Descripción

Usa documentación indexada de Angular Signals para validar el uso de `signal()`, template reads y patrones recomendados en el componente calculadora.

## Cuándo usar

- **Paso 3** del plan, tras indexar https://angular.dev/guide/signals en Cursor Docs.
- Después de Ctrl+K / Tab en el componente calculadora.

## Modo recomendado

**Ask mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Cruza `@Docs` con tu código y da feedback accionable sobre Signals. |
| **Gemini 3.1 Pro** | Bueno para comparar implementación vs documentación indexada en bloques largos. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@Docs` (Angular Signals) | Guía oficial indexada |
| `@calculator.component.ts` | Implementación actual |
| `@calculator.component.html` | Template con @if/@for |

## Prerequisito

Añadir en Cursor Settings → Docs: `https://angular.dev/guide/signals`

## Prompt

```
@Docs @calculator-frontend/src/app/components/calculator/calculator.component.ts @calculator-frontend/src/app/components/calculator/calculator.component.html

¿Estoy usando Signals correctamente según la documentación de Angular?

Revisa:
- Writable signals y .set() / lectura con ()
- Uso en template vs subscribe + signals (híbrido HttpClient)
- Oportunidades para computed() u OnPush (opcional)

Solo recomendaciones; no reescribas todo el archivo.
```
