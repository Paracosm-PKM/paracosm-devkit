import { test } from 'node:test';
import assert from 'node:assert/strict';
import initialize from '../dist/main.mjs';

test('the compiled example notifies the creator, including when someone else deletes it', async () => {
  const subscriptions = new Map(), notifications = [];
  const noop = () => {};
  initialize({
    subscribe(event, callback) {
      const callbacks = subscriptions.get(event) ?? new Set();
      callbacks.add(callback); subscriptions.set(event, callbacks);
      return () => callbacks.delete(callback);
    },
    actionNotify(notification) { notifications.push(notification); },
    logger: { debug: noop, info: noop, warn: noop, error: noop },
    registerPreference: preference => preference.defaultValue,
    registerIcon: noop, registerComponent: noop, registerStyleTool: noop,
    registerTool: noop, registerDialog: noop, registerTemplate: noop,
    registerImporter: noop, registerExporter: noop, registerKeybinding: noop,
    registerCalendar: noop, registerScheduledJob: noop, registerSlashCommand: noop,
    registerWebhookHandler: () => ({ url: '/api/plugins/http/page-notifications/timer-toast', token: 'example' }),
  });
  const emit = async (event, ...args) => { for (const callback of subscriptions.get(event) ?? []) await callback(...args); };
  const page = { id: 1, name: 'Example', content: [], meta: { createdBy: 'creator' } };
  await emit('onPageCreate', 'creator', page);
  await emit('onPageDelete', 'someone-else', page);
  assert.deepEqual(notifications, [
    { userId: 'creator', severity: 'info', message: 'Created page: Example' },
    { userId: 'creator', severity: 'warning', message: 'Deleted page: Example' },
  ]);
  await emit('onPageDelete', 'someone-else', { ...page, meta: {} });
  assert.equal(notifications.length, 2, 'legacy pages must not broadcast names to everyone');
});
