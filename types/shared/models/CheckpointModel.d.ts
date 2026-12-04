// Generated from Paracosm public models. Do not edit by hand.
import type { PageModel } from './PageModel';
import type { SearchSnippet } from '../search';
import type { TimelineEvent } from './Timeline';
import type { IconModel } from './IconModel';
/** An authenticated contributor, with display details retained if their profile is unavailable. */
export interface CheckpointContributor {
    id: string;
    name: string;
    icon: IconModel;
}
/** Metadata for a saved history checkpoint without its document snapshot. */
export interface CheckpointSummary {
    /** Unique checkpoint ID within the World. */
    id: number;
    /** ID of the page or Event List associated with the checkpoint. */
    pageId: number;
    /** Name of the checkpointed page or event at the time of capture. */
    name: string;
    /** Checkpoint creation time in Unix milliseconds. */
    timestamp: number;
    /** Description stored with the checkpoint. */
    message: string;
    /** Size of the compressed snapshot in bytes. */
    compressedBytes: number;
    /** Action that caused the checkpoint to be created. */
    source: 'automatic' | 'manual' | 'legacy' | 'rollback';
    /** Users whose changes were captured in this revision. */
    contributors?: CheckpointContributor[];
    /** Returned only by Historical Search; never part of the stored checkpoint. */
    matches?: SearchSnippet[];
}
/** A page checkpoint with its full saved document. */
export interface Checkpoint extends CheckpointSummary {
    /** Page snapshot stored by the checkpoint. */
    page: PageModel;
}
/** Identifies the page associated with a checkpoint response. */
export interface CheckpointNote {
    /** Page ID in the World. */
    id: number;
    /** Display name of the page. */
    name: string;
    icon?: IconModel;
    /** Whether the page stores an Event List. */
    eventList?: true;
}
/** Identifies the event associated with a checkpoint response. */
export interface EventCheckpointNote {
    /** Stable ID of the event within its Event List. */
    id: string;
    /** Display name of the event. */
    name: string;
    icon?: IconModel;
    /** Whether the event is absent from the current Event List. */
    deleted: boolean;
}
/** A historical snapshot of an event in an Event List. */
export interface EventCheckpoint extends CheckpointSummary {
    /** Event snapshot stored by the checkpoint. */
    event: TimelineEvent;
}
/** Information to review before restoring a checkpoint. */
export interface RollbackPreview {
    /** Messages describing consequences of the restore. */
    warnings: string[];
}
/** Configuration for automatic history checkpoints. */
export interface CheckpointSettings {
    /** Minutes between automatic checkpoints. */
    intervalMinutes: number;
}
/** Filters used to select checkpoints for listing or bulk deletion. */
export interface HistoryCriteria {
    /** Restrict results to this page's history. */
    pageId?: number;
    /** Earliest checkpoint time in Unix milliseconds. */
    from?: number;
    /** Latest checkpoint time in Unix milliseconds. */
    to?: number;
    /** Limit results to automatically created checkpoints. */
    automaticOnly?: boolean;
    /** Limit results to manually created checkpoints. */
    manualOnly?: boolean;
    /** Text to match in the checkpoint message. */
    message?: string;
    /** Limit results to checkpoints of currently deleted pages. */
    deletedOnly?: boolean;
}
/** Page information used to group and filter checkpoint history. */
export interface HistoryPage {
    /** ID of the page whose history is listed. */
    pageId: number;
    /** Display name of the page. */
    name: string;
    icon?: IconModel;
    /** Whether the page currently exists or has been deleted. */
    pageStatus: 'live' | 'deleted';
    /** Page path, when available. */
    path?: string;
}
/** A checkpoint summary annotated with the current status of its page. */
export interface HistoryRow extends CheckpointSummary {
    icon?: IconModel;
    /** Whether the page currently exists or has been deleted. */
    pageStatus: 'live' | 'deleted';
}
/** One result page from a checkpoint history query. */
export interface HistoryListing {
    /** Checkpoint summaries included in this result page. */
    rows: HistoryRow[];
    /** Total number of checkpoints matching the query. */
    total: number;
    /** Pages represented in the matching history. */
    pages: HistoryPage[];
}
/** Projected checkpoint deletion totals for one page. */
export interface HistoryDeletionPage extends HistoryPage {
    /** Number of checkpoints that would be deleted. */
    deleteCount: number;
    /** Number of checkpoints currently stored for the page. */
    totalCount: number;
    /** Percentage of the page's history that would be deleted. */
    percentage: number;
}
/** Bulk deletion plan shown to the user before confirmation. */
export interface HistoryDeletionPreview {
    /** Total number of checkpoints that would be deleted. */
    total: number;
    /** Breakdown of the proposed deletions by page. */
    pages: HistoryDeletionPage[];
    /** Fingerprint of the reviewed plan used to detect changes before deletion. */
    digest: string;
}
/** Confirmation request for a previewed bulk history deletion. */
export interface HistoryDeletionRequest {
    /** Filters used when generating the deletion preview. */
    criteria: HistoryCriteria;
    /** Fingerprint returned with the reviewed preview. */
    digest: string;
    /** Text entered to confirm bulk deletion. */
    confirmation: string;
}
/** Projected changes from restoring a World to an earlier point in time. */
export interface WorldRollbackPreview {
    /** Requested historical point in Unix milliseconds. */
    timestamp: number;
    /** Fingerprint of the reviewed rollback plan used to detect changes. */
    digest: string;
    /** Pages with snapshots that would be restored. */
    restore: {
        /** ID the restored page will have. */
        pageId: number;
        /** Name of the page in the selected checkpoint. */
        name: string;
        /** ID of the snapshot to restore. */
        checkpointId: number;
        /** Time of the selected checkpoint in Unix milliseconds. */
        timestamp: number;
    }[];
    /** Pages that would be deleted by the rollback. */
    remove: {
        /** ID of the page to delete. */
        pageId: number;
        /** Display name of the page to delete. */
        name: string;
    }[];
    /** Pages for which no suitable checkpoint is available. */
    unavailable: {
        /** ID of the page that cannot be restored. */
        pageId: number;
        /** Display name of the page that cannot be restored. */
        name: string;
    }[];
    /** Messages describing limitations and consequences of the rollback. */
    warnings: string[];
}
/** Request to apply a reviewed World rollback plan. */
export interface WorldRollbackRequest {
    /** Historical point used to generate the preview. */
    timestamp: number;
    /** Fingerprint returned with the reviewed rollback preview. */
    digest: string;
    /** Current account password used to authorize the rollback. */
    password: string;
}
/** IDs of the pages changed by a World rollback. */
export interface WorldRollbackResult {
    /** IDs of pages restored from checkpoints. */
    restored: number[];
    /** IDs of pages deleted during the rollback. */
    deleted: number[];
}
