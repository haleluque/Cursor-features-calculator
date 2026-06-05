#!/usr/bin/env bash
# beforeShellExecution — bloquea comandos shell claramente destructivos.
set -uo pipefail

input=$(cat || true)

extract_command() {
  if command -v jq >/dev/null 2>&1; then
    printf '%s' "$input" | jq -r '.command // empty' 2>/dev/null || true
    return
  fi
  if command -v python3 >/dev/null 2>&1; then
    printf '%s' "$input" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('command',''))" 2>/dev/null || true
    return
  fi
  printf '%s' "$input" | sed -n 's/.*"command"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1
}

emit_deny() {
  local reason="$1"
  printf '{"permission":"deny","user_message":"%s","agent_message":"Hook beforeShellExecution bloqueó el comando: %s"}\n' "$reason" "$reason"
  exit 2
}

emit_allow() {
  printf '{"permission":"allow"}\n'
  exit 0
}

command=$(extract_command)
normalized=$(printf '%s' "$command" | tr '[:upper:]' '[:lower:]')

if [ -z "$normalized" ]; then
  emit_allow
fi

# rm -rf y variantes
case "$normalized" in
  *"rm -rf"*|*"rm -fr"*|*"rm -r -f"*|*"rm -f -r"*)
    emit_deny "Comando bloqueado: rm -rf y variantes destructivas no están permitidas."
    ;;
esac
if printf '%s' "$normalized" | grep -qE 'rm[[:space:]]+-[^[:space:]]*r[^[:space:]]*f'; then
  emit_deny "Comando bloqueado: rm -rf y variantes destructivas no están permitidas."
fi

# format c: (Windows)
if printf '%s' "$normalized" | grep -qE 'format[[:space:]]+c:'; then
  emit_deny "Comando bloqueado: format de unidad del sistema (format c:) no está permitido."
fi

# Otros patrones claramente destructivos
if printf '%s' "$normalized" | grep -qE 'mkfs\.|diskpart|dd[[:space:]]+if=|shutdown[[:space:]]+/|poweroff|init[[:space:]]+0|del[[:space:]]+/f[[:space:]]+/s[[:space:]]+/q|rd[[:space:]]+/s[[:space:]]+/q'; then
  emit_deny "Comando bloqueado: patrón destructivo detectado."
fi

emit_allow
