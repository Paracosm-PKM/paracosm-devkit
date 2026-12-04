// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent } from './ParacosmSlate';
/** A note with a stable ID and a Slate document in each field named by `Body`. */
export type NoteModel<Id, Body extends string = 'content'> = {
    /** Stable identifier of the page or event. */
    id: Id;
} & {
    [Field in Body]: ParacosmDescendent[];
};
export declare const isEmptyNote: (nodes: ParacosmDescendent[]) => boolean;
export declare const copyNoteBody: (template: NoteModel<number>) => ParacosmDescendent[];
/** Comments belong to the source note even when its body is reused. */
export declare const withoutNoteComments: (nodes: ParacosmDescendent[]) => ParacosmDescendent[];
