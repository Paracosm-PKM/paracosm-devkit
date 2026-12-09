// Generated from Paracosm public models. Do not edit by hand.
import { type HostingRole, type PermissionUser } from './models/HostingSecurity';
import type { PageSummary } from './models/StorageModel';
export declare const pageSpoilerRolesKey = "spoilerRoles";
export declare const pageExcludedUsersKey = "spoilerExcludedUsers";
export declare const pageExcludedGroupsKey = "spoilerExcludedGroups";
export declare const isPageUserId: (value: unknown) => value is string;
/** null represents a malformed policy and denies non-Owner access. */
export declare function pageExcludedUsers(page: Pick<PageSummary, 'meta'>): string[] | null;
export declare function pageExcludedGroups(page: Pick<PageSummary, 'meta'>): string[] | null;
export declare function pageRevealRoles(page: Pick<PageSummary, 'meta'>): HostingRole[];
export interface ViewPermissions {
    roles: HostingRole[];
    excludedUsers?: string[];
    excludedGroups?: string[];
}
export declare function hasViewRestrictions(policy?: ViewPermissions | null): boolean;
export declare function permissionMetadata(policy?: ViewPermissions): PageSummary['meta'];
export declare function canViewPermissions(role: HostingRole | undefined, user: PermissionUser | undefined, groups: string[], policy?: ViewPermissions | null): boolean;
export declare function isViewPermissions(value: unknown): value is ViewPermissions;
/** An explicit child grant can never override an ancestor's restriction. */
export declare function visiblePageIds(pages: Pick<PageSummary, 'id' | 'parentId' | 'meta'>[], role: HostingRole | undefined, userId?: PermissionUser, groupIds?: string[]): Set<number>;
