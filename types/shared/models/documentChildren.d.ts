// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent, ParacosmElement } from './ParacosmSlate';
/** Image pins are authored links stored with the image, outside Slate's void children. */
export declare function documentChildren(node: ParacosmDescendent): ParacosmDescendent[];
/** Apply document projections to embedded links as well as ordinary Slate children. */
export declare function mapDocumentChildren(node: ParacosmElement, map: (nodes: ParacosmDescendent[]) => ParacosmDescendent[]): ParacosmElement;
