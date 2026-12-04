// Generated from Paracosm public models. Do not edit by hand.
import type { HostingRole } from './models/HostingSecurity';
import type { PageSummary } from './models/StorageModel';
export declare const profileAccountKey = "profileAccountId";
export declare function profileAccountId(page: Pick<PageSummary, 'meta'> | undefined): string | undefined;
export declare const isProfilePage: (page: Pick<PageSummary, "meta"> | undefined) => boolean;
export declare function canEditPage(page: Pick<PageSummary, 'meta'> | undefined, role: HostingRole | null | undefined, accountId?: string, guest?: boolean): boolean;
