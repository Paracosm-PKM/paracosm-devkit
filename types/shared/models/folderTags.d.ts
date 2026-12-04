// Generated from Paracosm public models. Do not edit by hand.
import type { PageSummary } from './StorageModel';
export declare const folderTagsKey = "folderTags";
export declare const folderTagScopes: readonly ["children", "descendants"];
export interface FolderTagRule {
    scope: typeof folderTagScopes[number];
    tags: string[];
}
export interface FolderTagMoveChange {
    id: number;
    name: string;
    gained: string[];
    lost: string[];
    canKeep: boolean;
}
export interface FolderTagMoveReview {
    signature: string;
    changes: FolderTagMoveChange[];
}
export interface FolderTagMoveConfirmation {
    signature: string;
    keep: {
        id: number;
        tags: string[];
    }[];
}
type FolderTagPage = Pick<PageSummary, 'id' | 'parentId' | 'meta'>;
export declare function folderTagRule(page: Pick<PageSummary, 'meta'>): FolderTagRule | undefined;
export declare function folderTagSources<T extends FolderTagPage>(page: T, getParent: (id: number) => T | undefined): {
    page: T;
    tags: string[];
}[];
export declare function folderTagsForPage(page: FolderTagPage, getParent: (id: number) => FolderTagPage | undefined): string[];
export {};
