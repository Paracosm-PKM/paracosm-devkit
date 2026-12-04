// Generated from Paracosm public models. Do not edit by hand.
import { type FuzzyPattern } from './fuzzyMatches';
export interface SearchOptions {
    caseSensitive: boolean;
    wholeWord: boolean;
    regex: boolean;
    fuzzy?: boolean;
}
export declare const defaultSearchOptions: SearchOptions;
/** Use the same matcher for finding notes and decorating their text. */
export type SearchPattern = RegExp | FuzzyPattern;
export interface SearchSnippet {
    text: string;
    matchStart: number;
    matchLength: number;
}
/** One bounded snippet per occurrence, including overlapping context windows. */
export declare function searchSnippets(text: string, pattern: SearchPattern | undefined): SearchSnippet[];
export declare function searchSnippetAt(text: string, offset: number, length: number): SearchSnippet;
export declare function searchPattern(query: string, options?: SearchOptions): SearchPattern | undefined;
export declare function searchExecMatches(text: string, pattern: SearchPattern | undefined): Generator<RegExpExecArray, void>;
export declare function searchMatches(text: string, pattern: SearchPattern | undefined): Generator<{
    index: number;
    text: string;
}, void>;
