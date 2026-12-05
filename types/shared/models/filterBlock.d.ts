// Generated from Paracosm public models. Do not edit by hand.
import type { PageModel } from './PageModel';
import type { ParacosmFormSelect } from './ParacosmSlate';
import type { IconModel } from './IconModel';
import type { ScriptField } from './javascriptSandbox';
import { type ScriptPageSource } from './scriptPage';
export { hashtagDictionary } from './scriptPage';
/** Which kinds of notes to include in Filter Block results. */
export interface ResultSources {
    /** Include matching pages in the results. */
    pages: boolean;
    /** Include matching Timeline events in the results. */
    events: boolean;
}
export declare const defaultResultSources: ResultSources;
/** Display labels for built-in Filter Block result columns. */
export declare const filterColumnLabels: {
    /** Label for the note title column. */
    readonly name: "Name";
    /** Label for the block count column. */
    readonly blocks: "Size in Blocks";
    /** Label for the note size column measured in bytes. */
    readonly bytes: "Size in Bytes";
    /** Label for the last modification time column. */
    readonly modifiedAt: "Last Modified Time";
    /** Label for the last editor column. */
    readonly modifiedBy: "Last Modified User";
};
/** Built-in or hashtag-derived column in a Filter Block result table. */
export type FilterColumn = {
    /** Built-in field displayed by the column. */
    field: keyof typeof filterColumnLabels;
    /** Reserved for the hashtag column variant. */
    hashtag?: never;
} | {
    /** Hashtag whose value is displayed in the column. */
    hashtag: string;
    /** Reserved for the built-in field column variant. */
    field?: never;
};
export declare const defaultFilterColumns: FilterColumn[];
export declare const filterColumnKey: (column: FilterColumn) => string;
/** Persisted sort and column filters for a Filter Block result table. */
export interface FilterTableState {
    /** Column and direction used to order results. */
    sort: {
        /** Column used for sorting. */
        column: FilterColumn;
        /** Direction in which values are sorted. */
        direction: 'asc' | 'desc';
    }[];
    /** Active column filters applied to the results. */
    filters: {
        /** Column to filter. */
        column: FilterColumn;
        /** Value the filter matches in that column. */
        value: string;
    }[];
}
export declare const defaultFilterTableState: FilterTableState;
export declare function isFilterTableState(value: unknown): value is FilterTableState;
export declare function isFilterColumns(value: unknown): value is FilterColumn[];
/** Parsed value of a hashtag or generated form attribute used by a filter. */
export type HashtagValue = boolean | number | string | null | Record<string, unknown> | unknown[];
/** Source configuration travels with results; page choices resolve against the viewer's current visible pages. */
export type FilterHashtagChoice = Pick<ParacosmFormSelect, 'source' | 'selectedPageId'>;
/** Normalized page or event data available to Filter Block queries. */
export interface FilterPage {
    /** Identifier of the row's source note. */
    id: number | string;
    /** Event metadata for rows sourced from an Event List. */
    event?: {
        /** ID of the represented Timeline event. */
        id: string;
        /** ID of the Event List that stores the event. */
        listId: number;
        /** Icon displayed for the event. */
        icon?: IconModel;
    };
    /** Display title of the result. */
    name: string;
    /** Plain-text content used by text queries. */
    content: string;
    /** Number of blocks in the indexed note. */
    blocks: number;
    /** Size of the indexed note in bytes. */
    bytes: number;
    /** Recorded creation time in Unix milliseconds. */
    createdAt: number | null;
    /** Recorded modification time in Unix milliseconds. */
    modifiedAt: number | null;
    /** ID of the user who last modified the note. */
    modifiedBy: string;
    /** Tags and their values available to queries. */
    hashtags: Record<string, HashtagValue>;
    /** Visible form field labels and their evaluated values. */
    fieldValues?: ScriptField[];
    /** Choice fields whose values can resolve to pages by hashtag. */
    hashtagChoices?: Record<string, FilterHashtagChoice>;
    /** Hashtag keys derived from evaluated form formulas or signature strokes. */
    calculatedHashtags?: string[];
}
/** Project each event once from already authorized, spoiler-redacted Event Lists. */
export declare function filterResults(pages: PageModel[], sources?: ResultSources): FilterPage[];
export declare function filterPage(page: ScriptPageSource & {
    content: PageModel['content'];
    _computed: NonNullable<ScriptPageSource['_computed']> & {
        _tags: string[];
    };
}): FilterPage;
/** Form values in table and filter scripts come from the same page projection. */
export declare function evaluatedScriptPage(content: PageModel['content'], source?: ScriptPageSource, indexedTags?: string[], indexExcludesFormAttributes?: boolean): FilterPage;
