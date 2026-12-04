// Generated from Paracosm public models. Do not edit by hand.
export interface FuzzyPattern {
    fuzzy: true;
    terms: string[];
    caseSensitive: boolean;
    wholeWord: boolean;
}
/** Bounded word comparisons avoid a whole-document edit-distance matrix. */
export declare function fuzzyMatches(text: string, pattern: FuzzyPattern): Generator<RegExpExecArray>;
