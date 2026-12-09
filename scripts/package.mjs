import { lstat, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { zipSync } from 'fflate';
import { root } from './build.mjs';
import { validatePluginManifest } from './plugin-manifest.mjs';

const info = validatePluginManifest(JSON.parse(await readFile(join(root, 'dist/plugin.json'), 'utf8')));
const files = {};
async function collect(directory, prefix = '') {
  for (const name of (await readdir(directory)).sort()) {
    const path = join(directory, name),
      relative = prefix + name;
    if ((await lstat(path)).isSymbolicLink()) throw new Error('Plugin assets must be regular files, not links.');
    if ((await lstat(path)).isDirectory()) await collect(path, relative + '/');
    else files[relative] = await readFile(path);
  }
}
await collect(join(root, 'dist'));
if (!files['main.mjs'] || !files['plugin.json']) throw new Error('Run the build before packaging.');
if (
  Object.keys(files).length > 2048 ||
  Object.values(files).reduce((size, bytes) => size + bytes.length, 0) > 128 * 1024 * 1024
)
  throw new Error('Plugin exceeds host archive limits.');
const archive = zipSync(files, { mtime: new Date('2000-01-01T00:00:00Z') });
if (archive.length > 32 * 1024 * 1024) throw new Error('Plugin archive exceeds 32 MiB.');
await mkdir(join(root, 'releases'), { recursive: true });
const filename = join(root, 'releases', `${info.id}-${info.version}.zip`);
await writeFile(filename, archive);
console.log(filename);
