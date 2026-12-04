// Generated from Paracosm public models. Do not edit by hand.
import type { ActivationStatus } from './Activation';
import type { GuestRole, HostingRole } from './HostingSecurity';
/** Account ceilings and feature availability under the host's license. */
export interface LicenseLimits {
    /** Maximum number of registered Citizens, or null for unlimited. */
    citizenLimit: number | null;
    /** Highest assignable role for Citizens subject to the plan ceiling. */
    citizenRole: HostingRole;
    /** Highest assignable role for guest invitations. */
    guestRole: GuestRole;
    /** Whether the plan supports account groups. */
    accountGroups: boolean;
    /** Whether the plan allows custom host branding. */
    brandedLogin: boolean;
    /** Whether the plan allows encrypted Worlds. */
    encryption: boolean;
    /** Whether the plan allows delegating access to other users. */
    delegateAccess: boolean;
}
export declare const unrestrictedLicense: LicenseLimits;
/** Only the host's verified activation determines the paid plan. Trials have all features. */
export declare function licenseLimits(status?: ActivationStatus): LicenseLimits;
export declare const roleWithinLimit: (role: HostingRole, maximum: HostingRole) => boolean;
export declare const limitedRole: <T extends HostingRole>(role: T, maximum: T) => T;
