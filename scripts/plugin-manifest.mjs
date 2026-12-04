// Shared by the host and the standalone devkit (copied by export:plugin-types).
import valid from 'semver/functions/valid.js';
import coerce from 'semver/functions/coerce.js';
import validRange from 'semver/ranges/valid.js';

export const validPluginId = id => typeof id === 'string'
  && /^[a-z][a-z0-9-]{0,79}$/.test(id)
  && !/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(id);

// Preserve numeric versions used by older archives, with deterministic range matching.
export const pluginVersion = value => typeof value === 'string'
  ? valid(value) ?? (/^\d+(?:\.\d+)?$/.test(value) ? coerce(value)?.version : null)
  : null;

import { validatePermissions } from './pluginPermissions.mjs';
export { requestedPermissions, permissionFingerprint, fullServerAcknowledgement, validatePermissions } from './pluginPermissions.mjs';

export function validatePluginManifest(value) {
  const text = (value, max) => typeof value === 'string' && !!value.trim() && value.length <= max;
  const object = value => value && typeof value === 'object' && !Array.isArray(value);
  const range = value => text(value, 200) && validRange(value) !== null;
  const keys = new Set(['$schema', 'schemaVersion', 'id', 'name', 'version', 'description', 'author', 'dependencies', 'engines', 'permissions']);
  if (!object(value) || Object.keys(value).some(key => !keys.has(key))
    || !validPluginId(value.id) || !text(value.name, 100) || !text(value.version, 80) || !pluginVersion(value.version)
    || (value.schemaVersion !== undefined && value.schemaVersion !== 1)
    || (value.$schema !== undefined && !text(value.$schema, 2048))
    || (value.description !== undefined && (typeof value.description !== 'string' || value.description.length > 2000))
    || (value.author !== undefined && (typeof value.author !== 'string' || value.author.length > 200)))
    throw new Error('plugin.json needs a portable lowercase id, name, and semantic version; only documented manifest fields are supported.');
  if (value.dependencies !== undefined && (!object(value.dependencies) || Object.keys(value.dependencies).length > 256
    || Object.entries(value.dependencies).some(([id, version]) => !validPluginId(id) || id === value.id || !range(version))))
    throw new Error('Plugin dependencies must map other plugin IDs to valid semantic version ranges.');
  if (value.engines !== undefined && (!object(value.engines) || Object.keys(value.engines).length !== 1
    || !range(value.engines.paracosm)))
    throw new Error('Plugin engines must contain a valid paracosm semantic version range.');
  if (value.permissions !== undefined) validatePermissions(value.permissions);
  return { ...value, name: value.name.trim() };
}
