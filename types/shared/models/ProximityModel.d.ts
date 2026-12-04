// Generated from Paracosm public models. Do not edit by hand.
/** Weighted connection between two pages in a proximity map. */
export interface ProximityConnection {
    /** Stable ID of the connection within the map. */
    id: string;
    /** Page ID at the source end of the connection. */
    source: number;
    /** Page ID at the target end of the connection. */
    target: number;
    /** Nonnegative distance, in the map author's units. */
    weight: number;
    /** Optional label displayed for the connection. */
    label?: string;
    /** Whether the connection has a source-to-target direction. */
    directed: boolean;
}
/** Named set of weighted page connections with an optional shared layout. */
export interface ProximityMap {
    /** Stable identifier of the map. */
    id: string;
    /** Name displayed when selecting a map. */
    name: string;
    /** Weighted connections between pages in the map. */
    connections: ProximityConnection[];
    /** Page IDs to shared map coordinates, independent of an individual view's camera. */
    positions?: ProximityPositions;
    /** Coordinate units per weight unit; fixed independently of node positions and the camera. */
    distanceScale?: number;
    /** Response-only; false if some connections are inaccessible. */
    canEdit?: boolean;
}
/** Editable data for creating or updating a proximity map. */
export type ProximityMapInput = Omit<ProximityMap, 'id' | 'canEdit'>;
/** Saved map positions keyed by page ID. */
export type ProximityPositions = Record<number, {
    /** Horizontal map coordinate. */
    x: number;
    /** Vertical map coordinate. */
    y: number;
}>;
export declare function validateProximityPositions(positions: ProximityPositions, pages: ReadonlySet<number>): void;
export declare function validateProximityMaps(maps: ProximityMap[], pages: ReadonlySet<number>): void;
