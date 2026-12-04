// Generated from Paracosm public models. Do not edit by hand.
import type { IconName } from './IconModel';
import type { LicenseLimits } from './LicenseLimits';
/** Stored role IDs used by the server to decide what a user can access. */
export type HostingRole = 'owner' | 'steward' | 'collaborator' | 'commenter' | 'viewer' | 'dormant';
/** Role assignable to an account for a specific World. */
export type WorldRole = Exclude<HostingRole, 'owner'>;
/** One user ID or a list of identities to check against access restrictions. */
export type PermissionUser = string | readonly string[];
export declare const permissionUserIds: (user?: PermissionUser) => readonly string[];
/** User-facing names for the stable role IDs used in storage and API responses. */
export declare const hostingRoleLabels: {
    /** Architect with full ownership of the host. */
    owner: string;
    /** Steward with World administration access. */
    steward: string;
    /** Shaper with permission to edit content. */
    collaborator: string;
    /** Chronicler with permission to comment. */
    commenter: string;
    /** Explorer with permission to view accessible content. */
    viewer: string;
    /** Dormant account without World access under this role. */
    dormant: string;
};
/** Role that can be assigned to a temporary guest. */
export type GuestRole = Exclude<HostingRole, 'owner' | 'dormant'>;
/** Directory record for a registered account on the host. */
export interface HostingAccount {
    /** Stable account ID used in sessions and access rules. */
    id: string;
    /** Account name shown in the directory and used at sign-in. */
    username: string;
    /** Account's default role. */
    role: HostingRole;
    /** World-specific role overrides keyed by World ID. */
    worldRoles?: Record<string, WorldRole>;
    /** Whether the account is blocked from signing in. */
    disabled: boolean;
    /** Optional account display color. */
    color?: string;
    /** Optional account display icon. */
    icon?: IconName;
}
/** Registered account with its profile page and presence in the World. */
export interface UserProfile extends HostingAccount {
    /** ID of the account's profile page in this World. */
    profilePageId: number;
    /** Whether the user is currently connected. */
    online: boolean;
    /** Last observed activity time in Unix milliseconds. */
    lastOnline?: number;
    /** Discriminates registered accounts from guests. */
    guest?: false;
}
/** Display and presence information for a temporary guest. */
export interface GuestProfile {
    /** Stable ID of the guest invitation. */
    id: string;
    /** Display name of the guest. */
    username: string;
    /** Guest's effective role in the current World. */
    role: HostingRole;
    /** Discriminates guests from registered accounts. */
    guest: true;
    /** Time when the guest token expires, in Unix milliseconds. */
    expires?: number;
    /** Whether the guest is currently connected. */
    online: boolean;
    /** Last observed activity time in Unix milliseconds. */
    lastOnline?: number;
    /** Optional guest display color. */
    color?: string;
    /** Optional guest display icon. */
    icon?: IconName;
}
/** Either a registered account profile or a guest profile shown in the World. */
export type UserDirectoryEntry = UserProfile | GuestProfile;
/** Accounts, current-World guests, and group memberships shown by the Users tool. */
export interface UserDirectory {
    users: UserDirectoryEntry[];
    groups: AccountGroup[];
}
/** Account administration record for a temporary invitation. */
export interface HostingGuest {
    /** Stable identifier of the guest invitation. */
    id: string;
    /** Display name given to the guest. */
    name: string;
    /** Role requested for the invitation. */
    role: GuestRole;
    /** Role the guest can use after the host applies access and license limits. */
    effectiveRole?: HostingRole;
    /** World to which the invitation grants access. */
    worldId?: string;
    /** Account ID of the person who issued the invitation. */
    sponsorId?: string;
    /** Invitation expiry time in Unix milliseconds. */
    expires: number;
    /** Optional guest display color. */
    color?: string;
    /** Optional guest display icon. */
    icon?: IconName;
}
/** A named set of accounts used in access rules. */
export interface AccountGroup {
    /** Stable group ID referenced by restrictions. */
    id: string;
    /** Display name of the group. */
    name: string;
    /** Account IDs assigned to the group. */
    memberIds: string[];
}
/** Data for administering registered accounts, guests, and groups. */
export interface AccountDirectory {
    /** Registered accounts visible to the caller. */
    users: HostingAccount[];
    /** Guest invitations visible to the caller. */
    guests: HostingGuest[];
    /** Account groups available for administration. */
    groups?: AccountGroup[];
    /** ID of the account that originally set up the host. */
    originalAccountId?: string;
    /** ID of the World currently in use. */
    worldId?: string;
    /** Worlds for which account roles can be managed. */
    worlds?: {
        /** Opaque World ID used to assign an override. */
        id: string;
        /** Display name of the World. */
        name: string;
    }[];
}
/** The legacy role field is accepted for compatibility; creation always starts Dormant. */
export interface CreateAccount {
    /** Sign-in and display name for the account. */
    username: string;
    /** Initial password for the account. */
    password: string;
    /** Legacy role input retained for compatibility. */
    role?: HostingRole;
    /** Initial account display color. */
    color?: string;
    /** Initial account display icon. */
    icon?: IconName;
}
/** Administrative changes to a registered account. */
export interface AccountChanges {
    /** New sign-in and display name. */
    username?: string;
    /** New role to assign to the account. */
    role?: HostingRole;
    /** World to which the role change applies, when specified. */
    worldId?: string;
    /** Whether to disable or re-enable sign-in. */
    disabled?: boolean;
    /** Replacement password set by an administrator. */
    password?: string;
    /** New account display color. */
    color?: string;
    /** New account display icon. */
    icon?: IconName;
}
/** Changes a signed-in user can make to their own profile. */
export interface AccountProfileChanges {
    /** New sign-in and display name. */
    username?: string;
    /** Current password used to verify a password change. */
    currentPassword?: string;
    /** New password chosen by the user. */
    password?: string;
    /** New profile display color. */
    color?: string;
    /** New profile display icon. */
    icon?: IconName;
}
export declare const canAdminWorld: (role: HostingRole | null | undefined) => role is "owner" | "steward";
export declare const canEditContent: (role: HostingRole | null | undefined) => role is "owner" | "steward" | "collaborator";
/** Updates to the host's owner and collaborator passwords. */
export interface HostingPasswordChanges {
    /** Omit to keep the current owner password. */
    ownerPassword?: string;
    /** Omit to keep the current password; an empty string disables collaborators. */
    collaboratorPassword?: string;
}
/** Session and permission state returned to the client by the host. */
export interface HostingSession {
    /** Features and role limits available under the host's plan. */
    licenseLimits?: LicenseLimits;
    /** Whether the host's sign-in setup is complete. */
    configured: boolean;
    /** Effective role, or null for an unauthenticated client. */
    role: HostingRole | null;
    /** ID of the signed-in account or guest. */
    accountId?: string;
    /** Group IDs used for the current user's access checks. */
    groupIds?: string[];
    /** User identities checked against content restrictions for this session. */
    restrictionUserIds?: string[];
    /** World selected by the session. */
    worldId?: string;
    /** Whether this user can delegate access to others. */
    delegateAccess?: boolean;
    /** Signed-in user's display name. */
    username?: string;
    /** Optional display color of the signed-in user. */
    color?: string;
    /** Optional display icon of the signed-in user. */
    icon?: IconName;
    /** Whether the session belongs to a temporary guest. */
    guest?: boolean;
    /** Session expiry in Unix milliseconds when the session has a deadline. */
    expires?: number;
    /** Token sent with authenticated state-changing requests. */
    csrfToken?: string;
    /** Whether the host has enabled the collaborator password. */
    collaboratorEnabled: boolean;
    /** Missing in older cached sessions means local-only. */
    allowNetworkAccess?: boolean;
    /** Environment setting that takes precedence over the saved network access setting. */
    networkAccessEnvironmentOverride?: string;
}
