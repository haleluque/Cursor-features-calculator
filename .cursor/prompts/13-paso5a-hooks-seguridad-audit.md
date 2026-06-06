# Hooks seguridad y auditoría (Paso 5A)

## Descripción

Crea hooks locales del plan: bloqueo de shell peligroso (`beforeShellExecution`) y log de ediciones (`afterFileEdit`).

## Cuándo usar

- **Paso 5A** del plan de entrenamiento.
- Demo entrevista: hooks = interceptores automáticos locales.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Codex 5.3** | Fuerte en scripts de hooks (stdin JSON, exit codes, parsing de comandos). |
| **Sonnet 4.6** | Alternativa si prefieres bash legible y documentación de pruebas en Windows. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Contexto del proyecto (opcional) |
| `.cursor/hooks.json` | Configuración hooks |
| `.cursor/hooks/*.sh` o `*.js` | Scripts |

## Prompt

```
Crea los hooks locales del Paso 5A en este proyecto:

1) Archivo `.cursor/hooks.json`:
{
  "version": 1,
  "hooks": {
    "beforeShellExecution": [
      {
        "command": ".cursor/hooks/block-dangerous-shell.sh",
        "failClosed": true
      }
    ],
    "afterFileEdit": [
      {
        "command": ".cursor/hooks/log-edit.sh"
      }
    ]
  }
}

2) Script `.cursor/hooks/block-dangerous-shell.sh` (bash, ejecutable):
   - Lee JSON de stdin, extrae el comando
   - Bloquea: rm -rf, format c:, comandos claramente destructivos
   - Responde {"permission":"deny",...} si bloquea, {"permission":"allow"} si ok

3) Script `.cursor/hooks/log-edit.sh` (bash, ejecutable):
   - Append a `.cursor/edit-audit.log`: timestamp + ruta del archivo editado
   - exit 0 siempre

4) Añade `.cursor/edit-audit.log` al .gitignore si existe

Solo archivos en .cursor/hooks/ y hooks.json. No modificar código de la app.

Al terminar, dime cómo probar: "rm -rf /" bloqueado y log tras editar un controller.
```

## Pruebas manuales

1. Agent mode: `Ejecuta rm -rf /` → debe bloquearse.
2. Editar un controller → revisar `.cursor/edit-audit.log`.
