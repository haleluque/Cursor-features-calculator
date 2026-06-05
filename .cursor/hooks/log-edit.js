#!/usr/bin/env node
/**
 * afterFileEdit - append-only audit log (Node.js, Windows/macOS/Linux).
 */
const fs = require('fs');
const path = require('path');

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

function appendDebug(projectRoot, message) {
  try {
    const debugLog = path.join(projectRoot, '.cursor', 'hook-debug.log');
    fs.mkdirSync(path.dirname(debugLog), { recursive: true });
    fs.appendFileSync(debugLog, `${new Date().toISOString()} ${message}\n`);
  } catch {
    // ignore
  }
}

function parsePayload(raw) {
  const cleaned = raw.replace(/^\uFEFF/, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const fileMatch = cleaned.match(/"file_path"\s*:\s*"((?:\\.|[^"\\])*)"/);
    const rootsMatch = cleaned.match(/"workspace_roots"\s*:\s*\[\s*"((?:\\.|[^"\\])*)"/);
    return {
      file_path: fileMatch ? JSON.parse(`"${fileMatch[1]}"`) : '',
      workspace_roots: rootsMatch ? [JSON.parse(`"${rootsMatch[1]}"`)] : [],
    };
  }
}

function toRelativePath(filePath, projectRoot) {
  if (!filePath) {
    return '';
  }
  const normalizedRoot = path.resolve(projectRoot);
  const normalizedFile = path.resolve(filePath);
  if (normalizedFile.startsWith(normalizedRoot + path.sep)) {
    return path.relative(normalizedRoot, normalizedFile).replace(/\\/g, '/');
  }
  return filePath.replace(/\\/g, '/');
}

readStdin()
  .then((raw) => {
    const data = parsePayload(raw || '');
    const roots = Array.isArray(data.workspace_roots) ? data.workspace_roots : [];
    const projectRoot = roots[0] ? path.resolve(roots[0].replace(/^\/([a-zA-Z]:)/, '$1')) : process.cwd();
    const logFile = path.join(projectRoot, '.cursor', 'edit-audit.log');
    const absolutePath = data.file_path || data.path || data.filePath || data.file || '';
    const filePath = toRelativePath(absolutePath, projectRoot) || absolutePath.replace(/\\/g, '/');

    fs.mkdirSync(path.dirname(logFile), { recursive: true });

    const timestamp = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
    const line = filePath
      ? `${timestamp} EDIT ${filePath}\n`
      : `${timestamp} EDIT (unknown path)\n`;

    fs.appendFileSync(logFile, line);
    appendDebug(projectRoot, `log-edit OK file=${filePath || '(unknown)'}`);
    process.exit(0);
  })
  .catch((error) => {
    appendDebug(process.cwd(), `log-edit ERROR ${error.message}`);
    process.exit(0);
  });
