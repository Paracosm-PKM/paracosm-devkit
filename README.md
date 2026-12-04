# Plugin Development Kit

Copy this directory to start a plugin. It contains its own build scripts and
public API declarations.

## Quickstart

### System Requirements

Use Node.js 24 or newer and pnpm.

```sh
pnpm install
pnpm run package
```

### Hello World

1. Install `releases/page-notifications-1.0.0.zip` through **Plugins** in the Server Settings.
2. Activate it and restart Paracosm.
3. Create a page to see an info notification; delete it to see a warning.

## Development

This is a standard TS project with the addition of the `plugin.json` file that contains critical metadata for Paracosm.

```json
{
  "$schema": "./plugin.schema.json",
  "schemaVersion": 1,
  "id": "page-notifications",
  "name": "Page Notifications Example",
  "version": "1.0.0",
  "description": "Page notifications starter, with an optional complete API tour.",
  "engines": {
    "paracosm": ">=1.0.0 <2.0.0"
  },
  "dependencies": {},
  "permissions": {
    "notes": "read",
    "notifications": true
  }
}
```

### Commands

| Command                     | Behavior                                                                                |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `pnpm run typecheck`        | Check source against the public API with TypeScript.                                    |
| `pnpm run build`            | Produce `dist/plugin.json`, `dist/main.mjs`, source maps and assets.                    |
| `pnpm run dev`              | Rebuild after source/manifest/asset changes. Does not install or hot-reload the plugin. |
| `pnpm test`                 | Test the compiled example; build first. Adapt the test when changing the example.       |
| `pnpm run package`          | Typecheck, build, test and create `releases/<id>-<version>.zip`.                        |
| `pnpm run build:examples`   | Build the complete API tour instead of the small starter.                               |
| `pnpm run package:examples` | Typecheck, build, test and package the complete API tour.                               |

### Importing

#### Libraries

During `pnpm run package`, your libraries will be merged into your main script.

> **WARNING**: this can cause package bloat, so please avoid this where possible.

#### File System

Request `files: "read"` and read packaged assets through the host API:

```ts
export default function initialize({ readFile }: PluginAPI) {
  const options = new TextDecoder().decode(readFile('assets/options.csv'));
}
```

### Plugin API

While the full documentation can be found in [the types folder](./types/shared/models/PluginModel.d.ts), we provide some examples below:

#### Subscription

To get access to a World event, you need to subscribe to it.

```ts
api.subscribe('onPageCreate', (creatorId, page) => {
  // Send a notification toast to the creator saying their page was created.
  api.actionNotify({ userId: creatorId, severity: 'info', message: page.name });
});
```

#### Registration

If you want to add new features to Paracosm PKM, you need to register them.

```ts
// Register a boolean
api.registerPreference({ id: 'enabled', label: 'Enabled', type: 'boolean', defaultValue: true });

// Register a string
api.registerPreference({ id: 'prefix', label: 'Prefix', type: 'string', defaultValue: 'Hello' });

// Register a bounded number
api.registerPreference({ id: 'count', label: 'Count', type: 'number', defaultValue: 1, min: 0, max: 10 });

// Get a preference value
const enabled = api.getPreference('enabled');
```

> **NOTE**: Shortcuts skip text inputs and editors unless you explicitly set `allowInEditor: true`.

```ts
// Make Ctrl+Alt+Y send a hello world toast
api.registerKeybinding({ id: 'hello', label: 'Say hello', shortcut: 'Ctrl+Alt+Y' }, ({ userId }) => {
  api.actionNotify({ userId, message: 'Hello World!' });
});
```

### More Examples

For a working example of every capability, check [the examples](./src/examples/main.ts) and run `pnpm run package:examples`, install the resulting ZIP, activate it, and restart.

Both builds use the same plugin ID; replace an installed copy through the normal uninstall/restart/install flow when switching examples.

The starter uses `plugin.json` and requests only note reads and notifications; it
runs in the restricted runtime. The API tour uses `plugin.examples.json` and
requests `extendUI` for its React renderers and other registrations. Both builds
keep their server workers restricted and require no full server access. UI code
has the signed-in user's browser-session access; review that grant before
activation. Plugins that separately request `fullServer` require typing `DANGER`.

The tour registers an Example Days Calendar, `/ExampleHttpToast`, an authenticated
incoming HTTP handler, and a scheduled job. Every 30 seconds the job sends a JSON
request to its own handler, which displays a toast. The slash command triggers
the same request immediately. Disable **Enable HTTP timer toasts** in plugin
preferences to stop recurring toasts. The endpoint credential stays in the
worker's closure, and `sendHttp: ["self"]` permits the local endpoint.
