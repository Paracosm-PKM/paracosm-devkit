// Generated from Paracosm public models. Do not edit by hand.
import { Descendant } from 'slate';
import { ParacosmDescendent } from './ParacosmSlate';
import type { PageRelationshipRole } from './RelationshipModel';
import { LinkModel, RelationshipModel } from './LinkModel';
import { Opt } from '../utils';
import type { PageSummary } from './StorageModel';
import type { NoteModel } from './NoteModel';
import type { ScriptPageSource } from './scriptPage';
/** A stored World page with content, metadata, and computed indexes. */
export interface PageModel extends NoteModel<number> {
    /** ID of the parent page, or undefined for a top-level page. */
    parentId: number | undefined;
    /** Page title shown in navigation and link labels. */
    name: string;
    /** Response-only: this role cannot edit a document containing hidden spoilers. */
    restrictedSpoilers?: boolean;
    /** Computed link, tag, and relationship indexes maintained by the host. */
    _computed: {
        /** Links authored on this page. */
        _links: LinkModel[];
        /** Links from other pages to this page. */
        _backlinks: LinkModel[];
        /**
         * @deprecated Retained as an empty array for older clients. Use _relationshipRoles.
         */
        _relationships: RelationshipModel[];
        /**
         * @deprecated Relationships no longer have an incoming/outgoing direction.
         */
        _backRelationships: RelationshipModel[];
        /**
         * Authored hashtags, form attributes, relationship role names and folder hashtags.
         */
        _tags: string[];
        /** Hashtags applied to this page by its own folder rule or an ancestor. */
        _folderTags?: string[];
        /** Stored relationship memberships, independent of authored links. */
        _relationshipRoles?: PageRelationshipRole[];
    };
    /** Persisted page metadata, including application and plugin properties. */
    meta: Record<string, string | number | boolean>;
}
/** Content-free page summary linked into the World navigation tree. */
export interface HierarchicalPageModel extends PageSummary {
    /** Page path used to navigate to this page. */
    path: string;
    /** Human-readable path showing the page's position in the tree. */
    displayPath: string;
    /** Parent node in the navigation tree, if any. */
    parent: HierarchicalPageModel | undefined;
    /** Immediate child pages in navigation order. */
    children: HierarchicalPageModel[];
}
/**
 * Sorts the input hierarchy so that items are clustered near parents and siblings
 * @param hierarchy
 * @returns
 */
export declare const sortHierarchy: (hierarchy: HierarchicalPageModel[]) => HierarchicalPageModel[];
/**
 * Converts a list of pages that have mere Ids into proper pointers
 * @param pages the input page records from the DB or otherwise
 * @returns an array of all pages that are linked via pointers
 */
export declare const buildHierarchy: (pages: PageSummary[]) => HierarchicalPageModel[];
/**
 * Viva la revolucion! (turn a hierarchical back into a normal)
 * @param hierarchical
 * @returns
 */
export declare const coup: (hierarchical: HierarchicalPageModel) => PageSummary;
export type PageHashtagIndex = Pick<PageModel['_computed'], '_relationshipRoles' | '_folderTags'>;
export declare const indexedPageHashtags: (index?: PageHashtagIndex) => string[];
/** Derive tags from the current document and its externally assigned folder and role tags. */
export declare const pageHashtags: (content: ParacosmDescendent[], index?: PageHashtagIndex, source?: ScriptPageSource) => string[];
export declare const compute: (page: PageModel, allPages: PageModel[], folderTags?: string[]) => PageModel;
export declare const countHashtags: (content: ParacosmDescendent[], hashtags?: Opt<Record<string, number>>, source?: ScriptPageSource) => Record<string, number>;
export declare const getHashtagList: (pages: PageSummary[]) => string[];
export declare const GetMinimalPageContent: (str?: string) => Descendant[];
