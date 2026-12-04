import { build, context } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validatePluginManifest } from './plugin-manifest.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');

export async function manifest(examples = false) {
  return validatePluginManifest(JSON.parse(await readFile(join(root, examples ? 'plugin.examples.json' : 'plugin.json'), 'utf8')));
}

// Import a browser entry as a source string: import dialog from './dialog.tsx?dialog'.
// Its dependencies are scoped to the browser function, never the worker closure.
function dialogs() {
  return {
    name: 'paracosm-dialogs',
    setup(builder) {
      builder.onResolve({ filter: /\?dialog$/ }, (args) => ({
        path: resolve(args.resolveDir, args.path.slice(0, -7)),
        namespace: 'dialog',
      }));
      builder.onLoad({ filter: /.*/, namespace: 'dialog' }, async (args) => {
        const result = await build({
          absWorkingDir: root,
          entryPoints: [args.path],
          bundle: true,
          write: false,
          platform: 'browser',
          format: 'iife',
          globalName: 'PluginDialog',
          target: 'es2022',
          jsx: 'transform',
          jsxFactory: 'React.createElement',
          jsxFragment: 'React.Fragment',
          tsconfigRaw: { compilerOptions: { jsx: 'react' } },
          metafile: true,
          external: ['react', '@mui/material', '@paracosm/plugin-ui'],
          plugins: [privateImports()],
          legalComments: 'inline',
        });
        const source = `function(props) {
        const React = props.React;
        const require = name => {
          if (name === 'react') return React;
          if (name === '@mui/material' || name === '@paracosm/plugin-ui') return props.components;
          throw new Error('Unsupported host UI import: ' + name);
        };
        ${result.outputFiles[0].text}
        return React.createElement(PluginDialog.default, props);
      }`;
        return {
          contents: `export default ${JSON.stringify(source)};`,
          loader: 'js',
          watchFiles: Object.keys(result.metafile.inputs).map((path) => resolve(root, path)),
        };
      });
    },
  };
}
function privateImports() {
  return {
    name: 'public-plugin-imports',
    setup(builder) {
      builder.onResolve({ filter: /^(renderer|server|shared)\// }, (args) => ({
        errors: [{ text: `Private application import: ${args.path}. Use the public plugin API.` }],
      }));
      builder.onResolve({ filter: /^@paracosm\/plugin$/ }, () => ({
        errors: [{ text: '@paracosm/plugin exports types only. Use import type; the host injects the runtime API.' }],
      }));
      builder.onResolve({ filter: /\.node$/ }, () => ({
        errors: [
          {
            text: 'Native addons need a platform-specific distribution and are not supported by this portable starter.',
          },
        ],
      }));
    },
  };
}
async function copyAssets(examples) {
  const info = await manifest(examples);
  const { writeFile } = await import('node:fs/promises');
  await writeFile(join(output, 'plugin.json'), JSON.stringify(info, null, 2) + '\n');
  await cp(join(root, 'plugin.schema.json'), join(output, 'plugin.schema.json'));
  const entries = await readdir(root);
  await rm(join(output, 'assets'), { recursive: true, force: true });
  if (entries.includes('assets')) {
    await cp(join(root, 'assets'), join(output, 'assets'), { recursive: true, dereference: false });
  }
}
export async function buildPlugin(watch = false, examples = false) {
  await manifest(examples);
  // output is fixed beneath this starter; never clean a caller-supplied path.
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  const options = {
    absWorkingDir: root,
    entryPoints: [examples ? 'src/examples/main.ts' : 'src/main.ts'],
    outfile: join(output, 'main.mjs'),
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'es2022',
    sourcemap: true,
    minify: false,
    legalComments: 'inline',
    plugins: [
      dialogs(),
      privateImports(),
      {
        name: 'plugin-assets',
        setup(builder) {
          builder.onEnd(async (result) => {
            if (!result.errors.length) await copyAssets(examples);
          });
        },
      },
    ],
    logLevel: 'info',
  };
  if (watch) {
    const ctx = await context(options);
    await ctx.watch();
    // Manifest/assets are not necessarily imported by the worker bundle.
    const { watch: watchFiles } = await import('node:fs');
    for (const name of [examples ? 'plugin.examples.json' : 'plugin.json', 'assets'])
      if ((await readdir(root)).includes(name)) {
        const watcher = watchFiles(join(root, name), { recursive: name === 'assets' }, () => {
          void ctx.rebuild().catch(console.error);
        });
        process.once('SIGINT', () => watcher.close());
      }
    console.log('Watching plugin sources. Reinstall the ZIP and restart Paracosm to load changes.');
    return ctx;
  }
  await build(options);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildPlugin(process.argv.includes('--watch'), process.argv.includes('--examples')).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
