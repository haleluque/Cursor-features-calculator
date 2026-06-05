#!/usr/bin/env node
/**
 * beforeShellExecution - block clearly destructive shell commands.
 */
function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
    process.stdin.resume();
  });
}

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      permission: 'deny',
      user_message: reason,
      agent_message: `Hook beforeShellExecution bloqueo el comando: ${reason}`,
    }),
  );
  process.exit(2);
}

function allow() {
  process.stdout.write(JSON.stringify({ permission: 'allow' }));
  process.exit(0);
}

function isDestructive(command) {
  const normalized = command.toLowerCase();

  if (/rm\s+-rf|rm\s+-fr|rm\s+-r\s+-f|rm\s+-f\s+-r/.test(normalized)) {
    return 'Comando bloqueado: rm -rf y variantes destructivas no estan permitidas.';
  }
  if (/rm\s+-[^\s]*r[^\s]*f/.test(normalized)) {
    return 'Comando bloqueado: rm -rf y variantes destructivas no estan permitidas.';
  }
  if (/format\s+c:/.test(normalized)) {
    return 'Comando bloqueado: format de unidad del sistema (format c:) no esta permitido.';
  }
  if (
    /mkfs\.|diskpart|dd\s+if=|shutdown\s+\/|poweroff|init\s+0|del\s+\/f\s+\/s\s+\/q|rd\s+\/s\s+\/q/.test(
      normalized,
    )
  ) {
    return 'Comando bloqueado: patron destructivo detectado.';
  }

  return null;
}

readStdin()
  .then((raw) => {
    let command = '';
    try {
      const data = JSON.parse(raw.replace(/^\uFEFF/, '').trim() || '{}');
      command = data.command || '';
    } catch {
      allow();
      return;
    }

    if (!command) {
      allow();
      return;
    }

    const reason = isDestructive(command);
    if (reason) {
      deny(reason);
      return;
    }

    allow();
  })
  .catch(() => {
    deny('Hook de seguridad no pudo validar el comando.');
  });
