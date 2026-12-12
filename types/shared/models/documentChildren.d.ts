// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent, ParacosmElement } from './ParacosmSlate';
/** Include rich content stored outside a void block's Slate children. */
export declare function documentChildren(node: ParacosmDescendent): ParacosmDescendent[];
/** Apply document projections to embedded links as well as ordinary Slate children. */
export declare function mapDocumentChildren(node: ParacosmElement, map: (nodes: ParacosmDescendent[]) => ParacosmDescendent[]): ParacosmElement;
