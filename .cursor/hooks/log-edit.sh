#!/usr/bin/env bash
# afterFileEdit — auditoría append-only de archivos editados por el agente.
set -uo pipefail

input=$(cat || true)

extract_json_field() {
  local expr="$1"
  if command -v jq >/dev/null 2>&1; then
    printf '%s' "$input" | jq -r "$expr" 2>/dev/null | head -1 || true
    return
  fi
  if command -v node >/dev/null 2>&1; then
    INPUT="$input" EXPR="$expr" node -e "
const data = JSON.parse(process.env.INPUT || '{}');
const parts = process.env.EXPR.split(' // ').map(s => s.trim());
for (const part of parts) {
  const key = part.replace(/^\\./, '');
  const value = data[key];
  if (value) { process.stdout.write(String(value)); process.exit(0); }
}
" 2>/dev/null || true
  fi
}

file_path=$(extract_json_field ".file_path // .path // .filePath // .file")
workspace_root=$(extract_json_field ".workspace_roots[0]")

if [ -z "$workspace_root" ]; then
  script_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
  workspace_root=$(cd "$script_dir/../.." && pwd)
fi

log_file="$workspace_root/.cursor/edit-audit.log"
debug_file="$workspace_root/.cursor/hook-debug.log"
timestamp=$(date -u +"%Y-%m-%dT%H:%M:%SZ" 2>/dev/null || date +"%Y-%m-%dT%H:%M:%SZ")

mkdir -p "$(dirname "$log_file")" 2>/dev/null || true

if [ -n "$file_path" ]; then
  printf '%s EDIT %s\n' "$timestamp" "$file_path" >> "$log_file"
else
  printf '%s EDIT (unknown path) raw=%s\n' "$timestamp" "$input" >> "$log_file"
fi

printf '%s log-edit.sh OK file=%s\n' "$timestamp" "${file_path:-unknown}" >> "$debug_file" 2>/dev/null || true

exit 0
