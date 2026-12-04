// Generated from Paracosm public models. Do not edit by hand.
import { IconModel } from './IconModel';
/** Legacy link metadata, read only when migrating older Worlds and history. */
export interface RelationshipModel {
    /** Legacy display icon for the relationship. */
    icon: IconModel;
    /** Role or tag stored at the source end of the link. */
    fromTag: string;
    /** Role or tag stored at the destination end of the link. */
    toTag: string;
    /** Display name stored for the legacy relationship. */
    label: string;
}
/** Indexed link from one page to another in a World. */
export interface LinkModel {
    /** ID of the page containing the link. */
    fromPageId: number;
    /** ID of the destination page. */
    toPageId: number;
    /** Imported destination title used to resolve a link by name. */
    targetName?: string;
    /** @deprecated Only present in pre-v5 backup indexes. */
    relationship?: RelationshipModel;
}
