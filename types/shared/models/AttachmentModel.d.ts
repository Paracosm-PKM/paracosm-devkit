// Generated from Paracosm public models. Do not edit by hand.
/** Stored metadata for a file attached to a World. */
export interface AttachmentModel {
    /** Attachment ID used to load the file or reference it in a block. */
    id: string;
    /** ID of the page the attachment was added to. */
    pageId: number;
    /** Original filename used to display and download the file. */
    filename: string;
    /** MIME type of the file. */
    mediaType: string;
    /** Size of the stored file in bytes. */
    size: number;
    /** Time the file was attached in Unix milliseconds. */
    createdAt: number;
    /** Uploader's name at the time the file was added, if recorded. */
    uploadedBy?: string;
    /** Response-only optimistic concurrency token for editable attachment content. */
    revision?: string;
}
/** Minimal reference to an existing attachment. */
export type AttachmentReference = {
    /** ID of the referenced attachment. */
    id: string;
};
/** Summary of a page that references an attachment. */
export type AttachmentPageReference = {
    /** ID of the referencing page. */
    id: number;
    /** Display title of the referencing page. */
    name: string;
    /** Path to the referencing page in the World. */
    path: string;
};
/** An attachment with references from pages in the World. */
export type AttachmentInventoryEntry = AttachmentModel & {
    /** Pages with content that references this attachment. */
    references: AttachmentPageReference[];
};
export declare const maxAttachmentBytes: number;
export declare const attachmentKind: (attachment: Pick<AttachmentModel, "mediaType"> & Partial<Pick<AttachmentModel, "filename">>) => "image" | "csv" | "audio" | "video" | "file";
/** Browsers do not always provide MIME types for local audio/video files. */
export declare const attachmentMediaType: (filename: string, supplied: string) => string;
