// Generated from Paracosm public models. Do not edit by hand.
import type { PageSummary } from './StorageModel';
import type { HierarchicalPageModel } from './PageModel';
/** Expand breadth-first while the next branch keeps visible rows below the limit. */
export declare function initialCollapsedNotes(hierarchy: HierarchicalPageModel[], limit?: number): Set<number>;
export declare function compareNoteOrder(a: Pick<PageSummary, 'id' | 'name' | 'meta'>, b: Pick<PageSummary, 'id' | 'name' | 'meta'>): number;
type NoteParent = Pick<PageSummary, 'id' | 'parentId'>;
export declare function canMoveNotes(byId: ReadonlyMap<number, NoteParent>, ids: ReadonlySet<number>, parentId?: number): boolean;
export declare function canMoveNote(pages: NoteParent[], id: number, parentId?: number): boolean;
/** Checks whether any selected page is an ancestor of another selected page. */
export declare function hasNestedNoteSelection(byId: ReadonlyMap<number, NoteParent>, ids: ReadonlySet<number>): boolean;
/** Placement of a moved note relative to the drop target in the page tree. */
export type NoteDropPosition = 'before' | 'inside' | 'after';
/** Resolves a note tree drop into a move request when the destination is valid. */
export declare function noteDropDestination(pages: PageSummary[], sourceId: number, targetId: number, position: NoteDropPosition): {
    parentId: number | undefined;
    beforeId: number | undefined;
    id: number;
} | undefined;
/** Resolve placement against the sibling list after removing the dragged notes. */
export declare function noteGroupDropDestination(pages: PageSummary[], ids: ReadonlySet<number>, targetId: number | undefined, position: NoteDropPosition): {
    parentId: number | undefined;
    beforeId: number | undefined;
} | undefined;
export {};
