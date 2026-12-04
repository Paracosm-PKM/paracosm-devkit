/**
 * This file contains a bunch of dummy example code to show what is possible with plugins.
 */

import type { PluginAPI, PageModel, PluginComponentRenderProps } from '@paracosm/plugin';
import initializeNotifications from '../main';
import panel from './panel.tsx?dialog';
import dialog from './dialog.tsx?dialog';

/** Run `pnpm run build:examples` to build this optional, complete API tour. */
export default function initialize(api: PluginAPI) {
  initializeNotifications(api);
  api.logger.debug('Debug log');
  api.logger.info('API examples ready');
  api.logger.warn('Example warning');
  api.logger.error('Example error log (does not stop the plugin)');

  // Subscribe to events
  api.subscribe('beforeTemplateApply', (template, target) => {
    if (template.meta.apiExample) target.name = 'Applied example template';
  });
  api.subscribe('onUserLogin', (userId) => api.logger.info('User logged in', userId));
  api.subscribe('onUserLogout', (userId) => api.logger.info('User logged out', userId));
  api.subscribe('onPageCreate', (userId, page) => api.logger.info('Page created', userId, page.id));
  api.subscribe('onPageLoad', (userId, page) => api.logger.info('Page loaded', userId, page.id));
  api.subscribe('onPageEdit', (userId, page) => api.logger.info('Page edited', userId, page.id));
  api.subscribe('onPageRename', (userId, page) => api.logger.info('Page renamed', userId, page.id));
  api.subscribe('onPageDelete', (userId, page) => api.logger.info('Page deleted', userId, page.id));
  api.subscribe('onPageComment', (userId, page) => api.logger.info('Page commented', userId, page.id));
  api.subscribe('onStartWorld', () => api.logger.info('World opened'));
  api.subscribe('onCloseWorld', () => api.logger.info('World closed'));

  // Every subscription returns an unsubscribe function. Call it to stop listening.
  const unsubscribe = api.subscribe('onStartWorld', () => {});
  unsubscribe();

  // Add user settings
  api.registerPreference({ id: 'enabled', label: 'Enable Example Action', type: 'boolean', defaultValue: true });
  api.registerPreference({ id: 'title', label: 'Example Page Title', type: 'string', defaultValue: 'API example' });
  api.registerPreference({ id: 'count', label: 'Example Count', type: 'number', defaultValue: 1, min: 1, max: 10 });
  api.registerPreference({ id: 'http-toasts', label: 'Enable HTTP timer toasts', type: 'boolean', defaultValue: true });

  // Create a basic calendar
  api.registerCalendar({
    id: 'example-days',
    name: 'Example Days',
    secondsPerUnit: 86400,
    units: [{ id: 'day', name: 'Day', instances: [] }],
    dateFormat: '{Day}',
  });

  // Listen to traffic
  const endpoint = api.registerWebhookHandler(
    'timer-toast',
    {
      type: 'object',
      additionalProperties: false,
      required: ['message'],
      properties: { message: { type: 'string', minLength: 1, maxLength: 200 } },
    },
    (request) => {
      const { message } = request.body as { message: string };
      api.notify({ message, severity: 'info' });
      return { received: true };
    },
  );
  // Send a message to yourself, processed by the receiver above.
  const sendToSelf = async () => {
    const response = await api.sendHttpRequest(endpoint.url, {
      method: 'POST',
      headers: { authorization: `Bearer ${endpoint.token}` },
      body: { message: 'Hello from the example HTTP timer!' },
    });
    if (response.status !== 200) throw new Error(`Example HTTP request failed: ${response.status}`);
  };
  // Schedule a job to run every 30s
  api.registerScheduledJob({ id: 'http-toast', intervalMs: 30000 }, async () => {
    if (api.getPreference('http-toasts')) await sendToSelf();
  });

  // Add a / insertion command
  api.registerSlashCommand(
    {
      id: 'http-toast',
      label: 'ExampleHttpToast',
      description: 'Send an authenticated request to this plugin and show a toast',
    },
    sendToSelf,
  );

  // Add a basic circle icon to the UI
  api.registerIcon({
    id: 'badge',
    name: 'Example badge',
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor"/></svg>',
  });

  // This a Slate JS component
  api.registerComponent({
    subtype: 'page-notifications:badge',
    render: function Badge({ React, components, element, updateElement, readOnly }: PluginComponentRenderProps) {
      const count = Number(element.data?.count ?? 0);
      return React.createElement(components.Chip, {
        label: `Count: ${count}`,
        disabled: readOnly,
        onClick: () => updateElement({ data: { count: count + 1 }, html: `<span>Count: ${count + 1}</span>` }),
      });
    }.toString(),
  });

  // This adds a button to the StyleBar
  api.registerStyleTool({
    id: 'badge',
    label: 'Insert example badge',
    icon: 'plugin:page-notifications:badge',
    element: {
      type: 'custom-inline-void',
      subtype: 'page-notifications:badge',
      html: '<span>Count: 0</span>',
      data: { count: 0 },
      children: [{ text: '' }],
    },
  });

  // Add a new tool to the left panel.
  api.registerTool({
    id: 'inspector',
    label: 'Example Inspector',
    icon: 'plugin:page-notifications:badge',
    render: panel,
  });
  api.registerDialog('page-info', dialog);

  const template: PageModel = {
    id: -1,
    parentId: undefined,
    name: 'API Example Template',
    meta: { isTemplate: true, apiExample: true },
    content: [
      { type: 'paragraph', children: [{ text: 'A template with native UI fields.' }] },
      { type: 'block-form-field', label: 'Notes', value: '', multiline: true, children: [{ text: '' }] },
      {
        type: 'form-select',
        label: 'Status',
        value: 'Draft',
        source: { type: 'manual', options: ['Draft', 'Ready'] },
        children: [{ text: '' }],
      },
    ],
    _computed: { _links: [], _backlinks: [], _relationships: [], _backRelationships: [], _tags: [] },
  };
  api.registerTemplate(template);
  api.registerImporter('json', 'Example Page JSON', (text) => JSON.parse(text) as PageModel);
  api.registerExporter('page', 'json', 'Example Page JSON', (page) => {
    api.downloadFile(`${page.name}.json`, JSON.stringify(page, null, 2), 'application/json');
  });
  api.registerExporter('world', 'json', 'Example World JSON', (world) => {
    api.downloadFile(`${world.name}.json`, JSON.stringify(world, null, 2), 'application/json');
  });
  api.registerExporter('page', 'txt', 'Example page dialog', (page) =>
    api.openDialog('page-info', { name: page.name }),
  );

  // This keybinding will only fire if you aren't in the editor pane.
  // WARNING: do not ever unconditionally write on type detection, lest you trigger yourself.
  api.registerKeybinding(
    { id: 'demo', label: 'Create API example page', shortcut: 'Ctrl+Alt+Shift+Y' },
    ({ userId }) => {
      if (!api.getPreference('enabled')) return;
      const page = api.savePage({
        name: String(api.getPreference('title')),
        content: [{ type: 'paragraph', children: [{ text: `Count: ${api.getPreference('count')}` }] }],
        meta: {},
      });
      const attachment = api.saveAttachment({
        pageId: page.id,
        filename: 'example.txt',
        mediaType: 'text/plain',
        data: new TextEncoder().encode('Hello from a plugin'),
      });
      const text = new TextDecoder().decode(api.loadAttachment(attachment.id));
      const loaded = api.loadPage(page.id); // A detached copy; no onPageLoad event.
      // Root-to-page paths work too, as does the older getPage([page.id]) name.
      api.loadPage([page.id]);
      api.savePage({
        id: loaded.id,
        content: [
          ...loaded.content,
          { type: 'attachment', attachmentId: attachment.id, filename: attachment.filename, children: [{ text: '' }] },
        ],
        meta: { exampleAttachmentText: text },
      });
      api.logger.info('Attachments in active World', api.getAttachments().length);
      api.notify({ userId, severity: 'success', message: `Created ${page.name} with an attachment` });
    },
  );
}
