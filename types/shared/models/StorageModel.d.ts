// Generated from Paracosm public models. Do not edit by hand.
import type { PageModel } from './PageModel';
import type { SearchSnippet } from '../search';
/** Navigation data; note bodies are fetched separately. */
export type PageSummary = Omit<PageModel, 'content'>;
/** Page mutation result used to update client page data and navigation. */
export interface PageChanges {
    /** Full page returned by the operation. */
    page: PageModel;
    /** Page summaries created or updated by the operation. */
    changed: PageSummary[];
    /** IDs of pages removed by the operation. */
    deleted: number[];
}
export interface PageSearchSnippet extends SearchSnippet {
    /** Offset in the title, indexed body, or permission-filtered body. */
    location?: {
        source: 'title' | 'body' | 'projectedBody';
        offset: number;
    };
}
/** A matching page or Timeline event with excerpts for display. */
export interface SearchHit {
    /** ID of the containing page in the World. */
    id: number;
    /** Display title of the matching note. */
    name: string;
    /** Text excerpts containing the search matches. */
    matches: PageSearchSnippet[];
    /** Event metadata when the result points into an Event List. */
    event?: {
        /** ID of the matching event. */
        id: string;
        /** ID of the Event List that stores the event. */
        listId: number;
        /** Display icon of the event, when set. */
        icon?: import('./IconModel').IconModel;
    };
}
export type LinkSearchDirection = 'from' | 'to';
export type LinkSearchHit = Omit<SearchHit, 'matches' | 'event'> & {
    event?: NonNullable<SearchHit['event']> & {
        timelineId?: string;
    };
    /** The authored destination of a broken link. The result opens its source. */
    brokenTarget?: string;
};
export type HashtagSearchMatch = {
    kind: 'text';
    tag?: string;
    snippet: PageSearchSnippet;
} | {
    kind: 'form';
    tag: string;
    snippet?: PageSearchSnippet;
} | {
    kind: 'relationship';
    tag: string;
    detail: string;
} | {
    kind: 'folder';
    tag: string;
};
export interface HashtagSearchHit extends Pick<SearchHit, 'id' | 'name' | 'event'> {
    matches: HashtagSearchMatch[];
}
/** Summary of the edits made by a search and replace operation. */
export interface SearchReplaceResult {
    /** Number of text replacements performed. */
    replacements: number;
    /** IDs of the pages updated by the operation. */
    pageIds: number[];
}
/** Short text preview of a page. */
export interface PagePreview {
    /** ID of the page being previewed. */
    id: number;
    /** Plain-text excerpt displayed in the preview. */
    text: string;
}
export declare const summarizePage: ({ content: _content, ...summary }: PageModel) => PageSummary;
