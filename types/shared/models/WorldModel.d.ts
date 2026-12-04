// Generated from Paracosm public models. Do not edit by hand.
/** Portable World content supplied to plugin exporters. */
export interface WorldModel {
    /** Display name of the exported World. */
    name: string;
    /** Pages included in the exported World. */
    pages: import('./PageModel').PageModel[];
}
/** Host information about a World and its storage or opening state. */
export interface WorldInfo {
    /** Opaque host identifier, shared with browser World selection and page URLs. */
    id?: string;
    /** Display name of the World. */
    name: string;
    /** Storage path for this World on the host. */
    directory: string;
    /** Host folder used to discover Worlds. */
    worldsDirectory: string;
    /** Whether the World needs initial setup before use. */
    setupRequired: boolean;
    /** Whether the World is currently open. */
    opened?: boolean;
    /** Whether the World's database is encrypted. */
    encrypted?: boolean;
    /** Whether the encrypted World needs a passphrase to open. */
    locked?: boolean;
}
export type WorldStart = 'scratch' | 'demo';
export interface WorldCreationOptions {
    name: string;
    /** Initial content. Omitted by older clients that expect the demo World. */
    startFrom?: WorldStart;
    overwrite?: boolean;
    /** Server Worlds folder shown when confirming a replacement. */
    expectedWorldsDirectory?: string;
}
/** Whether to import a PDB into a new World, overwrite a World, or insert its pages. */
export type PdbImportMode = 'new' | 'overwrite' | 'insert';
/** Settings supplied when importing a PDB archive. */
export interface PdbImportOptions {
    /** How to apply the imported World or pages. */
    mode: PdbImportMode;
    /** World name to use when creating or overwriting a World. */
    name?: string;
    /** Passphrase to unlock the source archive when required. */
    passphrase?: string;
}
/** World state returned by a completed PDB import. */
export interface PdbImportResult extends WorldInfo {
    /** Page changes returned when inserting into the current World. */
    imported?: import('./StorageModel').PageChanges;
}
/** Saved editor tabs and pane state for a World. */
export type WorldSession = {
    /** Open tabs to restore when the World is reopened. */
    tabs: {
        /** Stable tab ID used by saved pane selections. */
        id: number;
        /** ID of the page open in the tab, when present. */
        pageId?: number;
    }[];
    /** ID of the active tab. */
    activeTabId: number;
    /** Selected tab on the other side of the legacy two-pane layout. */
    otherTabId: number | null;
    /** Pane assignments keyed by tab ID. */
    tabSides: Record<number, number>;
    /** ID of the active pane. */
    activeSide: number;
    /** First pane's share of the legacy two-pane layout, as a percentage. */
    splitRatio: number;
    /** Saved pane and divider tree. */
    layout?: import('./EditorLayout').EditorLayout;
    /** Selected tab IDs keyed by pane ID. */
    paneSelections?: Record<number, number>;
};
/** Metadata shown for a World in the World picker. */
export interface WorldSummary {
    /** Whether the World is encrypted at rest. */
    encrypted?: boolean;
    /** Whether a passphrase is needed to open the World. */
    locked?: boolean;
    /** Display name of the World. */
    name: string;
    /** Host storage filename or path used to identify the World. */
    filename: string;
    /** Last known edit time in Unix milliseconds. */
    lastEditedAt?: number;
    /** Number of stored notes, when known. */
    noteCount?: number;
    /** Stored note data and attachment bytes, excluding history and SQLite/index overhead. */
    liveBytes?: number;
    /** Compressed page snapshots and any retained legacy history. */
    backupBytes?: number;
}
/** Page references collected for World-level link and tag indexing. */
export interface WorldReference {
    /** ID of the page containing the references. */
    id: number;
    /** Indexed links authored in the page. */
    links: import('./LinkModel').LinkModel[];
    /** Hashtags found in the page. */
    hashtags: string[];
    /** Link labels found in embedded diagrams. */
    diagramLabels: string[];
    /** Mermaid source collected from the page. */
    mermaid: string[];
}
