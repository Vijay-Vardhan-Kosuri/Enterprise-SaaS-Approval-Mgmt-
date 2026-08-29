import { readdir, readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';

const root = path.resolve('.');
const ignored = new Set(['.git', 'dist', 'node_modules', 'generated']);
const sourceExtensions = new Set(['.js', '.mjs', '.css', '.html', '.json', '.md', '.ps1']);
const files = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(target);
    else if (sourceExtensions.has(path.extname(entry.name))) files.push(target);
  }
}
function command(commandName, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(commandName, args, { stdio: 'inherit', shell: false });
    child.on('error', reject);
    child.on('exit', (code) => code === 0 ? resolve() : reject(new Error(`${commandName} exited with code ${code}`)));
  });
}
await collect(root);
let lines = 0;
for (const file of files) {
  const contents = await readFile(file, 'utf8');
  lines += contents.split(/\r?\n/).length;
  const unresolvedMarker = ['TO', 'DO:', ' replace'].join('');
  if (contents.includes(unresolvedMarker) || contents.includes(['FIX', 'ME'].join(''))) throw new Error(`Unresolved placeholder found in ${path.relative(root, file)}`);
}
const scripts = files.filter((file) => /\.(js|mjs)$/.test(file));
for (const script of scripts) await command(process.execPath, ['--check', script]);
if (lines <= 50000) throw new Error(`Expected more than 50,000 lines of code; found ${lines}. Run npm run generate.`);
console.log(`Quality checks passed: ${files.length} source files, ${lines.toLocaleString()} lines, ${scripts.length} JavaScript syntax checks.`);
