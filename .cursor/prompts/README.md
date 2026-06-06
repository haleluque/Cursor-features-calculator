# Prompts del plan Calculator — Índice

Prompts reutilizables del entrenamiento Cursor (Pasos 1–5). Copia el bloque **Prompt** de cada archivo en Ask o Agent mode según indique **Modo recomendado**.

| Archivo | Paso | Nombre corto |
|---------|------|--------------|
| [01-gobernanza-skill-add-calculator-feature.md](./01-gobernanza-skill-add-calculator-feature.md) | 1 | Crear skill add-calculator-feature |
| [02-gobernanza-validacion-pre-scaffold.md](./02-gobernanza-validacion-pre-scaffold.md) | 1 | Validar gobernanza pre-scaffold |
| [03-gobernanza-alinear-rutas-api.md](./03-gobernanza-alinear-rutas-api.md) | 1 | Alinear rutas `/api/calculator/...` |
| [04-gobernanza-opcion-a-historial.md](./04-gobernanza-opcion-a-historial.md) | 1 | Opción A historial en evaluate |
| [05-gobernanza-contrato-errores-http.md](./05-gobernanza-contrato-errores-http.md) | 1 | Contrato ApiError en AGENTS.md |
| [06-paso2-scaffold-completo.md](./06-paso2-scaffold-completo.md) | 2 | Scaffold backend + frontend |
| [07-paso2-ask-diseno-crud-evaluate.md](./07-paso2-ask-diseno-crud-evaluate.md) | 2 | Ask: diseño CRUD/evaluate |
| [08-paso4-crear-subagentes.md](./08-paso4-crear-subagentes.md) | 4 | Crear test-fixer + code-reviewer |
| [09-paso4-tdd-red-modulo.md](./09-paso4-tdd-red-modulo.md) | 4 | TDD RED operador % |
| [10-paso4-tdd-green-modulo-subagentes.md](./10-paso4-tdd-green-modulo-subagentes.md) | 4 | TDD GREEN + subagentes |
| [11-paso4-bucle-tests-subagentes.md](./11-paso4-bucle-tests-subagentes.md) | 4 | Bucle tests genérico |
| [12-documentar-operador-modulo-agents.md](./12-documentar-operador-modulo-agents.md) | 4+ | Documentar % en AGENTS.md |
| [13-paso5a-hooks-seguridad-audit.md](./13-paso5a-hooks-seguridad-audit.md) | 5A | Hooks shell + audit log |
| [14-probar-skill-anadir-feature.md](./14-probar-skill-anadir-feature.md) | 1 | Probar descubrimiento skill |
| [15-paso2-contexto-folder-file-recent.md](./15-paso2-contexto-folder-file-recent.md) | 2 | @folder @file @recent |
| [16-paso3-docs-revisar-signals.md](./16-paso3-docs-revisar-signals.md) | 3 | @Docs revisar Signals |
| [17-gobernanza-crear-frontend-rule-y-agents.md](./17-gobernanza-crear-frontend-rule-y-agents.md) | 1 | Crear frontend-angular.mdc + AGENTS.md |
| [18-gobernanza-workspace-monorepo.md](./18-gobernanza-workspace-monorepo.md) | 1 | Workspace raíz única |
| [19-evaluacion-paso1-criterios-exito.md](./19-evaluacion-paso1-criterios-exito.md) | 1 | Evaluación Paso 1 (checklist) |
| [20-documentacion-readme-proyecto.md](./20-documentacion-readme-proyecto.md) | — | Generar README completo |
| [21-documentacion-automations-readme.md](./21-documentacion-automations-readme.md) | — | Sección Automations en README |
| [22-operaciones-gitignore-untrack.md](./22-operaciones-gitignore-untrack.md) | — | .gitignore + git rm --cached |
| [23-paso5a-hooks-fix-windows-node.md](./23-paso5a-hooks-fix-windows-node.md) | 5A | Hooks Node.js en Windows |
| [24-operaciones-npm-audit-fix.md](./24-operaciones-npm-audit-fix.md) | — | npm audit frontend |

## Orden sugerido (primera vez)

1. Gobernanza: **17** → 01 → 03 → 04 → 05 → **19** (o 02)  
2. Workspace: **18**  
3. Scaffold: 07 (Ask) → 06 (Agent) → 15  
4. UI + Docs: 16 (tras indexar angular.dev/guide/signals)  
5. Subagentes + TDD: 08 → 09 → 10 → 12  
6. Hooks: 13 → **23** (si Windows)  
7. Cierre repo: **22** → **20** → **21** → **24** (opcional)

## Notas

- Prefijos numéricos mantienen el orden del plan de entrenamiento.
- Cada archivo incluye: descripción, cuándo usar, modo, **modelos recomendados** (máx. 2), recursos `@` y prompt listo para copiar.

### Guía rápida de modelos

| Tipo de tarea | Modelos habituales en estos prompts |
|---------------|-------------------------------------|
| Gobernanza / docs (`AGENTS.md`, rules) | Sonnet 4.6, Opus 4.8, GPT-5.5 |
| Scaffold / Agent autónomo + subagentes | Opus 4.8, Composer 2.5 |
| Tests (RED) / scripts / Git / npm | Codex 5.3, Sonnet 4.6 |
| Ask ligero / contexto `@folder` | Gemini 3 Flash, Sonnet 4.6 |
| README largo / síntesis repo | Gemini 3.1 Pro, Sonnet 4.6 |
| Fixes triviales post-green | Haiku 4.5 (plan Paso 4; no en todos los prompts) |
