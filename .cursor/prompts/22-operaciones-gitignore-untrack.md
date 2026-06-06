# .gitignore y dejar de trackear target/

## Descripción

Crea o amplía `.gitignore` y saca del índice Git carpetas ya commiteadas (`target/`, `node_modules/`, cache Angular).

## Cuándo usar

- Tras `mvn compile` o `npm install` cuando Git muestra artefactos de build.
- Cuando `.gitignore` no surte efecto porque los archivos ya estaban trackeados.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Codex 5.3** | Tareas Git/shell repetitivas (`git rm --cached`, patrones `.gitignore`) con pocos errores. |
| **Haiku 4.5** | Suficiente para operaciones simples de untrack si el diff es pequeño y acotado. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@.gitignore` | Patrones a añadir |
| `git status` | Ver qué está trackeado |

## Prompt

```
Crea o actualiza `.gitignore` en la raíz con:

- calculator-frontend/node_modules/
- calculator-frontend/.angular/cache/
- calculator-backend/target/

Si `calculator-backend/target/` ya estaba en Git, ejecuta:
  git rm -r --cached calculator-backend/target

Explica por qué .gitignore solo no basta para archivos ya trackeados.
Confirma con git status que target/ ya no aparece como modified.
```
