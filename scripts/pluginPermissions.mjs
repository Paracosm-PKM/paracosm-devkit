export const permissionNames = ['extendUI', 'files', 'notes', 'history', 'events', 'accounts', 'attachments', 'receiveHttp', 'sendHttp', 'notifications', 'background', 'fullServer'];
/** @param {{ permissions?: import('../types/shared/models/PluginModel').PluginPermissions }} manifest
 * @returns {import('../types/shared/models/PluginModel').PluginPermissions} */
export const requestedPermissions = manifest => manifest.permissions ?? { fullServer: true, extendUI: true };
export const permissionFingerprint = permissions => JSON.stringify(Object.fromEntries(Object.entries(permissions)
  .filter(([, value]) => value !== false && value !== undefined && !(Array.isArray(value) && !value.length))
  .sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => [key, Array.isArray(value) ? [...value].sort() : value])));
/** @param {{ author?: string, name: string }} _manifest */
export const fullServerAcknowledgement = _manifest => 'DANGER';
/** @param {import('../types/shared/models/PluginModel').PluginPermissions} requested
 * @param {import('../types/shared/models/PluginModel').PluginPermissions} granted */
export function isPermissionSubset(requested, granted) {
  return Object.entries(granted).every(([name, value]) => {
    if (value === false || value === undefined || (Array.isArray(value) && !value.length)) return true;
    const maximum = requested[name];
    if (Array.isArray(value)) return Array.isArray(maximum) && value.every(domain => maximum.includes('*') || maximum.includes(domain));
    if (value === 'read' || value === 'write') return maximum === 'write' || maximum === value;
    return value === true && maximum === true;
  });
}
/** @param {import('../types/shared/models/PluginModel').PluginPermissions} requested
 * @param {import('../types/shared/models/PluginModel').PluginPermissions} granted
 * @returns {'none' | 'partial' | 'all'} */
export function permissionApprovalStatus(requested, granted) {
  if (permissionFingerprint(requested) === permissionFingerprint(granted)) return 'all';
  return Object.values(granted).some(value => value && (!Array.isArray(value) || value.length)) ? 'partial' : 'none';
}
export function validatePermissions(permissions) {
  if (!permissions || typeof permissions !== 'object' || Array.isArray(permissions)
    || Object.keys(permissions).some(key => !permissionNames.includes(key))) throw new Error('Invalid plugin permissions.');
  for (const [key, value] of Object.entries(permissions)) {
    if (['files', 'notes', 'history', 'events', 'accounts', 'attachments'].includes(key)) {
      if (!['read', 'write'].includes(value)) throw new Error(`Invalid ${key} permission tier.`);
    } else if (key === 'sendHttp') {
      if (!Array.isArray(value) || value.length > 100 || new Set(value).size !== value.length
        || value.some(domain => typeof domain !== 'string' || domain.length > 253
          || (domain !== '*' && domain !== 'self' && !/^(?:[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(?::[0-9]{1,5})?$/.test(domain))))
        throw new Error('sendHttp must list lowercase destination hostnames, self, or *.');
    } else if (typeof value !== 'boolean') throw new Error(`Invalid ${key} permission.`);
  }
  return permissions;
}

