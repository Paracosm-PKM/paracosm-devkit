// Generated from Paracosm public models. Do not edit by hand.
/** A point in NodeView layout coordinates. */
export type NodeViewPoint = {
    /** Horizontal coordinate. */
    x: number;
    /** Vertical coordinate. */
    y: number;
};
/** Saved camera position and magnification for a NodeView layout. */
export type NodeViewViewport = {
    /** Layout coordinates at the center of the viewport. */
    center: NodeViewPoint;
    /** Zoom multiplier applied to the layout. */
    zoom: number;
};
/** Saved view state used to restore a NodeView when reopened. */
export type NodeViewState = {
    /** ID of the selected page. */
    selectedId?: number;
    /** Page IDs of expanded branches in the planetary layout. */
    expandedBranches?: number[];
    /** Saved camera for the graph layout. */
    viewport?: NodeViewViewport;
    /** Saved camera for the planetary layout. */
    planetaryViewport?: NodeViewViewport;
    /** Keep network layouts stable when reopening the saved camera. */
    positions?: Record<string, NodeViewPoint>;
    /** IDs of planetary hubs pinned by the user. */
    pinnedHubs?: string[];
    /** Saved positions of planetary hubs keyed by hub ID. */
    planetaryHubPositions?: Record<string, NodeViewPoint>;
};
export declare function isNodeViewState(value: unknown): value is NodeViewState;
/** Settings that determine which connections NodeView shows and how it arranges them. */
export type NodeViewSettings = {
    /** Source of edges shown in the view. */
    mode: 'links' | 'relationships' | 'proximity';
    /** ID of the proximity map selected in proximity mode. */
    selectedProximityMap?: string;
    /** Whether to identify clusters in the proximity map. */
    detectProximityClusters?: boolean;
    /** Layout algorithm used to position nodes. */
    layout: 'planetary' | 'network' | 'flowchart' | 'dagre' | 'elk' | 'circle' | 'grid';
    /** Whether to hide pages without visible connections. */
    hideUnconnected: boolean;
    /** Tag filters applied to the graph. */
    selectedTags: string[];
    /** Selected relationship filters applied to the graph. */
    selectedRelationships: string[];
};
export declare const defaultNodeViewSettings: () => NodeViewSettings;
export declare function isNodeViewSettings(value: unknown): value is NodeViewSettings;
