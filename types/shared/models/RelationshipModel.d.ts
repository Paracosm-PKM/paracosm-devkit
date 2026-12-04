// Generated from Paracosm public models. Do not edit by hand.
import type { IconModel } from './IconModel';
export declare const relationshipLineStyles: readonly ["taxi", "bezier", "straight"];
/** Path shape used to draw a relationship connection in NodeView. */
export type RelationshipLineStyle = typeof relationshipLineStyles[number];
export declare const relationshipLineWeights: readonly ["fine", "normal", "bold", "extra-bold", "double", "double-bold"];
/** Stroke thickness or pair of parallel strokes for a relationship connection. */
export type RelationshipLineWeight = typeof relationshipLineWeights[number];
/** Definition of a participant role within a relationship type. */
export interface RelationshipRole {
    /** Stable identifier used to assign participants to this role. */
    id: string;
    /** Display name of the role. */
    name: string;
    /** Role order in sequence-based layouts. Defaults to zero for older data. */
    sequence?: number;
    /** Optional display icon for the role. */
    icon?: IconModel;
    /** Optional path shape for connections to this role in NodeView. */
    lineStyle?: RelationshipLineStyle;
    /** Optional line weight. Older roles use Normal. */
    lineWeight?: RelationshipLineWeight;
}
/** Role input accepted as a name or as a structured definition. */
export type RelationshipRoleInput = string | {
    /** Existing role ID to retain when editing a definition. */
    id?: string;
    /** Display name to give the role. */
    name: string;
    /** Relative position used for ordering roles in sequence-based layouts. */
    sequence?: number;
    /** Optional display icon to assign to the role. */
    icon?: IconModel;
    /** Optional path shape for connections to this role. */
    lineStyle?: RelationshipLineStyle;
    /** Optional line weight for connections to this role. */
    lineWeight?: RelationshipLineWeight;
};
export declare function validRelationshipIcon(icon: IconModel): boolean;
/** Named relationship definition and the roles its instances can assign. */
export interface RelationshipType {
    /** Stable key referenced by instances of this relationship type. */
    id: string;
    /** Display name of the relationship type. */
    name: string;
    /** Participant roles defined by this type. */
    roles: RelationshipRole[];
    /** Whether the current user can delete this relationship type. */
    canDelete?: boolean;
    /** Whether the current user can edit this relationship type. */
    canEdit?: boolean;
}
/** A concrete relationship connecting pages or other relationship instances through roles. */
export interface RelationshipInstance {
    /** Stable identifier of the instance. */
    id: string;
    /** ID of the relationship type that defines its roles. */
    relationshipId: string;
    /** A role can be empty, and a page can bear several roles. */
    roles: Record<string, number[]>;
    /** Role assignments to other instances, in addition to directly assigned pages. */
    subrelationships?: Record<string, string[]>;
    /** Optional name that distinguishes this instance from others of the same type. */
    alias?: string;
    /** Response-only: false when some participants are inaccessible to this user. */
    canEdit?: boolean;
}
/** Relationship definitions and their saved instances for a World. */
export interface RelationshipsData {
    /** Available relationship type definitions. */
    types: RelationshipType[];
    /** Saved assignments of participants to relationship roles. */
    instances: RelationshipInstance[];
}
/** Includes the instance itself; shared branches are visited only once. */
export declare function relationshipDescendants(instances: RelationshipInstance[], id: string): Set<string>;
export declare function relationshipPageIds(instances: RelationshipInstance[], id: string): number[];
export declare function validateSubrelationships(data: RelationshipsData): void;
/** Indexed relationship memberships for one page and role. */
export interface PageRelationshipRole {
    /** Path shape used for this role's graph connections. */
    lineStyle?: RelationshipLineStyle;
    /** Line weight used for this role's graph connections. */
    lineWeight?: RelationshipLineWeight;
    /** Display icon of the role. */
    icon?: IconModel;
    /** Meta instances are rendered as hulls rather than page-to-hub connections. */
    metaInstanceIds?: string[];
    /** Nested instance IDs grouped by the instance that contains them. */
    subrelationshipIds?: Record<string, string[]>;
    /** ID of the relationship type. */
    relationshipId: string;
    /** Display name of the relationship type. */
    relationshipName: string;
    /** ID of the participant role. */
    roleId: string;
    /** Display name of the participant role. */
    roleName: string;
    /** Relationship instances in which the page holds this role. */
    instanceIds: string[];
    /** Role order used in sequence-based layouts. */
    sequence?: number;
    /** Instance ID to its optional alias, for memberships in this role. */
    aliases?: Record<string, string>;
}
