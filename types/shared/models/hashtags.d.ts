// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent } from './ParacosmSlate';
import type { PageSummary } from './StorageModel';
import type { ScriptPageSource } from './scriptPage';
export declare const hashtagTypes: readonly ["Inline", "Role", "Folder", "Form"];
export type HashtagType = typeof hashtagTypes[number];
export type DescribedHashtagType = Extract<HashtagType, 'Inline' | 'Folder'>;
export interface HashtagUsage {
    tag: string;
    type: HashtagType;
    pages: {
        id: number;
        name: string;
        eventList?: boolean;
    }[];
}
export interface HashtagDescription {
    tag: string;
    /** Omitted on existing inline descriptions. */
    type?: DescribedHashtagType;
    content: ParacosmDescendent[];
}
export declare function customHashtagLabel(input: string): string | undefined;
export declare function visitInlineHashtags(nodes: ParacosmDescendent[], visit: (node: Extract<ParacosmDescendent, {
    type: 'hashtag';
}>) => void): void;
export declare function inlineHashtags(content: ParacosmDescendent[]): string[];
export declare function documentHashtags(content: ParacosmDescendent[], page?: ScriptPageSource): {
    inline: string[];
    form: string[];
};
export declare function roleHashtags(page: PageSummary): string[];
