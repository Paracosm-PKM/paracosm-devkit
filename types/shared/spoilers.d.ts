// Generated from Paracosm public models. Do not edit by hand.
import { type HostingRole, type PermissionUser } from './models/HostingSecurity';
import type { ParacosmDescendent, TextComment } from './models/ParacosmSlate';
export declare const hostingRoles: HostingRole[];
export declare const isHostingRole: (value: unknown) => value is HostingRole;
export declare const isSpoiler: (node: ParacosmDescendent) => boolean;
export declare const canRevealSpoiler: (node: ParacosmDescendent, role: HostingRole | null | undefined, userId?: PermissionUser, groupIds?: string[]) => boolean;
export declare const hasRoleSpoilers: (nodes: ParacosmDescendent[]) => boolean;
export declare const hasHiddenSpoilers: (nodes: ParacosmDescendent[], role: HostingRole | null | undefined, userId?: PermissionUser, groupIds?: string[]) => boolean;
/** Fixed placeholders disclose neither original text, markup, nor length. */
export declare function redactSpoilers(nodes: ParacosmDescendent[], role: HostingRole | null | undefined, userId?: PermissionUser, groupIds?: string[]): ParacosmDescendent[];
export declare function textComments(nodes: ParacosmDescendent[], found?: Map<string, TextComment>): Map<string, TextComment>;
