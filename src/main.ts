import type { PluginAPI } from '@paracosm/plugin';

/** The host injects the API. All imports from @paracosm/plugin are type-only. */
export default function initialize({ subscribe, actionNotify }: PluginAPI) {
  subscribe('onPageCreate', (creatorId, page) => {
    actionNotify({ userId: creatorId, severity: 'info', message: `Created page: ${page.name}` });
  });

  subscribe('onPageDelete', (_deleterId, page) => {
    // createdBy is host-authored metadata retained across saves and restarts.
    // Older pages may not have it; do not guess a recipient or broadcast their name.
    const creatorId = page.meta.createdBy;
    if (typeof creatorId !== 'string') return;
    actionNotify({ userId: creatorId, severity: 'warning', message: `Deleted page: ${page.name}` });
  });
}
