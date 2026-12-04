import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { unzipSync } from 'fflate';
import * as React from 'react';
import { root } from './build.mjs';

test('a standalone build bundles npm dependencies and TSX dialogs, copies assets, and packages only output', async () => {
  // The fixture sits beneath the devkit so it uses only this package's declared
  // dependencies. No application build scripts, aliases or runtime are involved.
  const parent = join(root, '.tmp'); await mkdir(parent, { recursive: true });
  const fixture = await mkdtemp(join(parent, 'toolkit-'));
  try {
    for (const name of ['src', 'scripts', 'assets']) await mkdir(join(fixture, name));
    await cp(join(root, 'scripts/build.mjs'), join(fixture, 'scripts/build.mjs'));
    await cp(join(root, 'scripts/package.mjs'), join(fixture, 'scripts/package.mjs'));
    await cp(join(root, 'scripts/plugin-manifest.mjs'), join(fixture, 'scripts/plugin-manifest.mjs'));
    await cp(join(root, 'scripts/pluginPermissions.mjs'), join(fixture, 'scripts/pluginPermissions.mjs'));
    await cp(join(root, 'plugin.schema.json'), join(fixture, 'plugin.schema.json'));
    await writeFile(join(fixture, 'package.json'), '{"type":"module"}');
    await writeFile(join(fixture, 'plugin.json'), JSON.stringify({ id: 'independent-example', name: 'Independent', version: '1.0.0' }));
    await writeFile(join(fixture, 'assets/options.csv'), 'Name\nExample\n');
    await writeFile(join(fixture, 'src/helper.ts'), 'export const suffix: string = " from a bundled helper";');
    await writeFile(join(fixture, 'src/dialog.tsx'), `import * as React from 'react';
      import { Box } from '@mui/material';
      import { suffix } from './helper';
      export default function Dialog({data}) { return <Box>{data.message + suffix}</Box>; }`);
    await writeFile(join(fixture, 'src/main.ts'), `import { strToU8 } from 'fflate';
      import dialog from './dialog.tsx?dialog';
      export default function initialize(api) {
        api.registerDialog('options', dialog);
        api.registerExporter('page', 'txt', 'Example', page => api.downloadFile('example.txt', strToU8(page.name)));
      }`);
    const run = script => {
      const result = spawnSync(process.execPath, [script], { cwd: fixture, encoding: 'utf8', windowsHide: true });
      assert.equal(result.status, 0, result.stderr || result.stdout || String(result.error));
    };
    run('scripts/build.mjs'); run('scripts/package.mjs');
    let renderSource, exporter;
    const { default: initialize } = await import(pathToFileURL(join(fixture, 'dist/main.mjs')).href);
    const downloads = [];
    initialize({ registerDialog(_id, source) { renderSource = source; }, registerExporter(_scope, _ext, _label, callback) { exporter = callback; }, downloadFile(name, data) { downloads.push({ name, data }); } });
    exporter({ name: 'Bundled dependency' });
    assert.equal(new TextDecoder().decode(downloads[0].data), 'Bundled dependency');
    // Evaluate in a fresh function scope, as the host does in the browser.
    const render = new Function(`return (${renderSource})`)();
    const Box = () => null;
    const element = render({ React, components: { Box }, data: { message: 'Hello' } });
    const dialog = element.type(element.props);
    assert.equal(dialog.type, Box);
    assert.equal(dialog.props.children, 'Hello from a bundled helper');
    const files = unzipSync(await readFile(join(fixture, 'releases/independent-example-1.0.0.zip')));
    assert.deepEqual(Object.keys(files).sort(), ['assets/options.csv', 'main.mjs', 'main.mjs.map', 'plugin.json', 'plugin.schema.json']);
    assert.equal(new TextDecoder().decode(files['assets/options.csv']), 'Name\nExample\n');
    await writeFile(join(fixture, 'src/main.ts'), "import 'renderer/private'; export default function() {}");
    const rejected = spawnSync(process.execPath, ['scripts/build.mjs'], { cwd: fixture, encoding: 'utf8', windowsHide: true });
    assert.notEqual(rejected.status, 0);
    assert.match(rejected.stderr, /Private application import/);
  } finally { await rm(fixture, { recursive: true, force: true }); }
});
