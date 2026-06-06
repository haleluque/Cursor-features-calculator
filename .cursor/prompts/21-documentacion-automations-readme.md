# Documentar Automations en README

## Descripción

Añade al README la sección de **Cursor Automations** (p. ej. escaneo de vulnerabilidades en push a `master`).

## Cuándo usar

- Tras configurar una Automation en Cursor Cloud.
- Complemento del prompt **20-documentacion-readme-proyecto**.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Redacta secciones técnicas claras (trigger, modelo, instrucciones de Automation). |
| **GPT-5.5** | Bueno para integrar capturas/descripciones en markdown sin perder estructura. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@README.md` | Sección a insertar/actualizar |
| Captura o detalle de la Automation | Trigger, modelo, instrucciones |

## Prompt

```
@README.md

Añade una sección "Automations (Cursor)" al README con esta automation:

- Nombre: Scan codebase for vulnerabilities
- Estado: Active
- Trigger: Push en rama master (cualquier autor)
- Modelo: Composer 2.5
- Tools: Memories
- Objetivo: revisor de seguridad; vulnerabilidades medium/high/critical con attack path end-to-end
- Flujo: explorar repo, auth, REST/RPC, SQL, shell, ficheros, webhooks, secretos, logging

Integra la sección junto a la gobernanza Cursor (rules, hooks, subagentes).
No modifiques código de aplicación.
```
