// Generated from Paracosm public models. Do not edit by hand.
import type { PageModel } from './PageModel';
import type { AttachmentModel } from './AttachmentModel';
import type { IconName } from './IconModel';
import type { ParacosmCustomElement, ParacosmCustomInlineForm } from './ParacosmSlate';
import type { CustomIcon } from './CustomIconModel';
import type { WorldInfo, WorldModel } from './WorldModel';
/** An insertion choice in a plugin's Style Bar menu. */
export interface StyleToolOptionModel {
    /** Text displayed for the choice. */
    label: string;
    /** Optional icon next to the choice. */
    icon?: IconName;
    /** Custom editor element inserted when this option is selected. */
    element: ParacosmCustomElement;
}
/** A Style Bar button that inserts an element or opens a menu of elements. */
export interface StyleToolModel {
    /** Stable ID for the tool within the plugin. */
    id: string;
    /** Display label of the tool. */
    label: string;
    /** Icon rendered on the tool button. */
    icon: IconName;
    /** Element to insert when the tool acts as a single button. */
    element?: ParacosmCustomElement;
    /** Insertion choices displayed in the tool menu. */
    options?: StyleToolOptionModel[];
}
/** Browser React function source, without JSX or server-side closures. */
export interface CustomElementModel {
    /** Custom element subtype this renderer handles. */
    subtype: string;
    /** Self-contained React renderer supplied as browser function source. */
    render: string;
}
/** Menu registration for a plugin importer or exporter. */
export interface PluginPorter {
    /** Host-assigned ID used to invoke the registered action. */
    id: string;
    /** File extension handled by the action. */
    fileExtension: string;
    /** Menu label shown for the action. */
    menuStr: string;
}
/** Import action that may open a dialog directly in the client. */
export interface PluginImporter extends PluginPorter {
    /** Host-assigned ID of the dialog that receives the selected file text. */
    dialogId?: string;
}
/** Export action registered for either a page or a whole World. */
export interface PluginExporter extends PluginPorter {
    /** Determines which source data the exporter receives. */
    scope: 'world' | 'page';
}
/** Registered modal dialog and its browser renderer. */
export interface PluginDialog {
    /** Registered dialog identifier used when opening the dialog. */
    id: string;
    /** Self-contained React function source evaluated in the browser. */
    render: string;
}
/** Plugin interface opened from a button in the left panel. */
export interface PluginTool extends PluginDialog {
    /** Display label of the panel tool. */
    label: string;
    /** Icon shown in the panel navigation. */
    icon: IconName;
}
/** Left-panel tools receive the same client API and components as dialogs. */
export type PluginToolRenderProps = PluginDialogRenderProps;
/** File payload forwarded to the client for download. */
export interface PluginDownload {
    /** Suggested filename for the download. */
    filename: string;
    /** File contents serialized in the specified encoding. */
    data: string;
    /** How to decode the data into file bytes. */
    encoding: 'utf8' | 'base64';
    /** MIME type used for the download. */
    mediaType: string;
}
/** Client-visible effects returned after a plugin action runs. */
export interface PluginActionResult {
    /** Pages to import as a result of the action, when supplied. */
    pages?: Omit<PageModel, '_computed'>[];
    /** Files to download when the action completes. */
    downloads: PluginDownload[];
    /** Optional client dialog to open after the action. */
    dialog?: {
        /** Registered ID of the dialog to open. */
        id: string;
        /** Payload passed to the dialog renderer. */
        data: unknown;
    };
}
/** Plugin registrations and preference values exposed to the client. */
export interface PluginUI {
    /** Plugin commands available from the editor's slash menu. */
    slashCommands?: PluginSlashCommand[];
    /** Plugin controls contributed to the Style Bar. */
    styleTools: StyleToolModel[];
    /** Browser renderers registered for custom element subtypes. */
    customElements: CustomElementModel[];
    /** Registered SVG icons supplied by plugins. */
    icons: CustomIcon[];
    /** Available plugin import actions. */
    importers?: PluginImporter[];
    /** Available plugin export actions. */
    exporters?: PluginExporter[];
    /** Registered dialog renderers. */
    dialogs?: PluginDialog[];
    /** Registered left-panel tools. */
    tools?: PluginTool[];
    /** Plugin shortcuts available in the client. */
    keybindings?: PluginKeybinding[];
    /** Registered preference definitions with their current values. */
    preferences?: (PluginPreference & {
        /** Effective preference value shown in the client. */
        value: PluginPreferenceValue;
    })[];
}
/** Event names and argument tuples accepted by PluginAPI.subscribe. */
export interface PluginEvents {
    /** Runs synchronously before a template is applied and can mutate the target draft. */
    beforeTemplateApply: [template: PageModel, target: PageModel];
    /** Runs when a user starts a signed-in session. */
    onUserLogin: [userId: string];
    /** Runs when a user signs out. */
    onUserLogout: [userId: string];
    /** Runs after a new page is committed and receives its detached snapshot. */
    onPageCreate: [creatorId: string, page: PageModel];
    /** A successful GET /api/page/:id, with the snapshot visible to that user. */
    onPageLoad: [userId: string, page: PageModel];
    /** Runs after deletion is committed and receives the deleted page snapshot. */
    onPageDelete: [deleterId: string, page: PageModel];
    /** Runs after a page edit is committed and receives the updated snapshot. */
    onPageEdit: [editorId: string, page: PageModel];
    /** Runs after a page rename is committed and receives the updated snapshot. */
    onPageRename: [renamerId: string, page: PageModel];
    /** Runs after a comment change is committed and receives the updated page snapshot. */
    onPageComment: [commenterId: string, page: PageModel];
    /** Runs when a World becomes active. */
    onStartWorld: [];
    /** Runs when the active World closes. */
    onCloseWorld: [];
}
/** Primitive value stored for a plugin preference. */
export type PluginPreferenceValue = string | number | boolean;
/** Typed setting contributed to the plugin's preferences UI. */
export type PluginPreference = {
    /** Stable key for the setting within the plugin. */
    id: string;
    /** Label displayed for the setting. */
    label: string;
    /** Optional help text displayed with the setting. */
    description?: string;
} & ({
    /** Uses a text input for the preference. */
    type: 'string';
    /** Text used until a preference value is saved. */
    defaultValue: string;
} | {
    /** Uses a numeric input for the preference. */
    type: 'number';
    /** Number used until a preference value is saved. */
    defaultValue: number;
    /** Minimum accepted numeric value. */
    min?: number;
    /** Maximum accepted numeric value. */
    max?: number;
} | {
    /** Uses a toggle for the preference. */
    type: 'boolean';
    /** Boolean used until a preference value is saved. */
    defaultValue: boolean;
});
/** Keyboard shortcut registered by a plugin. */
export interface PluginKeybinding {
    /** Stable ID for the shortcut within the plugin. */
    id: string;
    /** Command name displayed in shortcut settings. */
    label: string;
    /** Default shortcut that users can override. */
    shortcut: string;
    /** Whether the shortcut can trigger while editing a note. */
    allowInEditor?: boolean;
}
/** Host context passed to a plugin's shortcut callback. */
export interface PluginKeybindingContext {
    /** ID of the user who invoked the shortcut. */
    userId: string;
}
/** A live message sent from a plugin to connected clients. */
export interface PluginNotification {
    /** Text displayed in the notification. */
    message: string;
    /** Optional level controlling the notification's appearance. */
    severity?: 'info' | 'success' | 'warning' | 'error';
    /** Omit to notify everyone currently connected. */
    userId?: string;
}
/** Notifications delivered together by the client polling API. */
export interface PluginNotificationBatch {
    /** Cursor to send on the next poll. */
    cursor: number;
    /** Notifications delivered with their server IDs. */
    notifications: (PluginNotification & {
        /** Server sequence ID for this notification. */
        id: number;
    })[];
}
/** Client operations use the signed-in user's normal permissions. */
export interface PluginDialogProps {
    /** Payload from the action that opened the dialog, when supplied. */
    data: unknown;
    /** World and editor context at the time the UI is rendered. */
    context: {
        /** Active World information, when available. */
        world?: WorldInfo;
        /** ID of the current editor page, when available. */
        pageId?: number;
    };
    /** Client operations available to the plugin UI. */
    api: {
        /** Loads the specified page or the current page when the ID is omitted. */
        getPage: (id?: number) => Promise<PageModel>;
        /** Loads the active World's content visible to the signed-in user. */
        getWorld: () => Promise<WorldModel>;
        /** Imports pages and any supplied proximity maps into the current World. */
        importPages: (pages: Omit<PageModel, '_computed'>[], proximityMaps?: import('./ProximityModel').ProximityMap[]) => Promise<void>;
        /** Starts a browser download using the supplied filename and contents. */
        downloadFile: (filename: string, data: string | Uint8Array, mediaType?: string) => void;
    };
    /** Closes the dialog or panel tool. */
    onClose: () => void;
}
/** Host React components injected into plugin dialogs and tools. */
export type PluginUIComponents = Pick<typeof import('@mui/material'), 'Alert' | 'Box' | 'Button' | 'Checkbox' | 'Dialog' | 'DialogActions' | 'DialogContent' | 'DialogTitle' | 'FormControlLabel' | 'Stack' | 'TextField' | 'Typography'> & {
    /** Displays a transient message in the plugin UI. */
    Notification: import('react').ComponentType<{
        /** Content displayed in the notification. */
        children: import('react').ReactNode;
        /** Level used to style the notification. */
        severity?: 'info' | 'success' | 'warning' | 'error';
        /** Time in milliseconds before the notification closes automatically. */
        duration?: number;
        /** Callback invoked when the notification closes. */
        onClose?: () => void;
    }>;
};
/** Browser entries can use these injected props without importing host modules. */
export interface PluginDialogRenderProps extends PluginDialogProps {
    /** Host React instance for rendering and hooks. */
    React: typeof import('react');
    /** Host UI components available to the browser renderer. */
    components: PluginUIComponents;
}
/** Plugin manifest fields used for display, compatibility, and permission review. */
export interface PluginMetadata {
    /** Omission identifies a legacy plugin requiring full server access. */
    permissions?: PluginPermissions;
    /** Optional schema URL for manifest editing tools. */
    $schema?: string;
    /** Version of the plugin manifest format. */
    schemaVersion?: 1;
    /** Unique plugin ID used for installation and registration. */
    id: string;
    /** Display name of the plugin. */
    name: string;
    /** Semantic version of the plugin release. */
    version: string;
    /** Optional description shown in plugin management. */
    description?: string;
    /** Optional author name shown in plugin management. */
    author?: string;
    /** Required installed plugin IDs mapped to supported version ranges. */
    dependencies?: Record<string, string>;
    /** Host version compatibility requirements. */
    engines?: {
        /** Supported Paracosm version range. */
        paracosm: string;
    };
}
/** Omit id (or use -1) to create; an existing id updates that page. */
export type PluginPageInput = Partial<Pick<PageModel, 'name' | 'content' | 'meta' | 'parentId'>> & {
    /** Page ID to update, or -1 to create a page. */
    id?: number;
};
/** File and metadata to save as a World attachment. */
export interface PluginAttachmentInput {
    /** ID of the page the attachment is associated with. */
    pageId: number;
    /** Filename to store with the attachment. */
    filename: string;
    /** Optional MIME type for the stored file. */
    mediaType?: string;
    /** File bytes to store. */
    data: Uint8Array;
}
/** Props injected into registered editor components. Render children once for text elements. */
export interface PluginComponentRenderProps {
    /** Host React instance for rendering and hooks. */
    React: typeof import('react');
    /** Host UI components available to the editor renderer. */
    components: Pick<typeof import('@mui/material'), 'Box' | 'Button' | 'Chip' | 'Dialog' | 'DialogActions' | 'DialogContent' | 'DialogTitle' | 'IconButton' | 'InputAdornment' | 'ListItemIcon' | 'Menu' | 'MenuItem' | 'TextField' | 'Tooltip' | 'Typography'> & {
        HistogramChart: import('react').ComponentType<{
            values: readonly number[];
        } | {
            buckets: readonly [label: string, count: number][];
        }>;
    };
    /** Host component for rendering registered icon names. */
    Icon: import('react').ComponentType<{
        /** Name of the icon to render. */
        name: IconName;
        /** Requested icon size in pixels. */
        size?: number;
    }>;
    /** Current custom Slate element being rendered. */
    element: ParacosmCustomElement;
    /** Applies changes to the element's markup, configuration, or form answer. */
    updateElement: (changes: Partial<Pick<ParacosmCustomInlineForm, 'html' | 'data' | 'label' | 'value' | 'entryData'>> & {
        /** Clear the independent answers of repeated copies when reconfiguring a field. */
        resetFormEntries?: boolean;
    }) => void;
    /** Whether the current editor disallows changes. */
    readOnly: boolean;
    /** Whether the renderer may edit field configuration, even when form entry is allowed. */
    configurationReadOnly: boolean;
    /** Remove the current custom element if the page layout is editable. */
    removeElement?: () => void;
    /** Copy labeled counts as a chart-only table on the native editor clipboard. */
    copyChart: (buckets: readonly [label: string, count: number][]) => Promise<void>;
    /** Renders the native form field handle when the field's layout is editable. */
    renderFieldHandle?: (options: {
        menuId: string;
        open: boolean;
        onOpen: (anchor: HTMLButtonElement) => void;
    }) => import('react').ReactNode;
    /** Slate-rendered children to include in the component output. */
    children?: import('react').ReactNode;
}
/** Page template contributed by an installed plugin. */
export interface PluginTemplate {
    /** Registration ID used to select the template. */
    id: string;
    /** Display name of the plugin that supplied the template. */
    pluginName: string;
    /** Page content and metadata used as the template. */
    template: PageModel;
}
/** Plugin manifest combined with installation and runtime state. */
export interface PluginInfo extends PluginMetadata {
    /** Permissions the host has approved for the plugin. */
    approvedPermissions?: PluginPermissions;
    /** How much of the requested access has been approved. */
    permissionApprovalStatus?: 'none' | 'partial' | 'all';
    /** Whether permission review is needed before the plugin can run. */
    permissionApprovalRequired?: boolean;
    /** Whether the plugin is configured to be enabled. */
    active: boolean;
    /** Whether the plugin is currently loaded and running. */
    running: boolean;
    /** Whether removal is scheduled for the next restart. */
    pendingRemoval: boolean;
    /** Whether a replacement ZIP will be applied at the next restart. */
    pendingUpdate?: boolean;
    /** Error message recorded for the plugin, when present. */
    error?: string;
}
/** Host-level summary of installed plugins and pending changes. */
export interface PluginStatus {
    /** Installed plugins and their individual states. */
    plugins: PluginInfo[];
    /** IDs of plugins configured to be enabled. */
    active: string[];
    /** Whether pending plugin changes require a restart. */
    restartRequired: boolean;
    /** Host path to the plugin configuration file. */
    configFile: string;
    /** Error loading or managing the plugin configuration, when present. */
    error?: string;
    /** Whether the current runtime supports restarting from the UI. */
    canRestart: boolean;
}
/** Plugin-scoped logging functions backed by the host logger. */
export interface PluginLogger {
    /** Writes detailed diagnostic information. */
    debug: (message: string, ...details: unknown[]) => void;
    /** Writes normal operational information. */
    info: (message: string, ...details: unknown[]) => void;
    /** Writes a warning for an unexpected or degraded condition. */
    warn: (message: string, ...details: unknown[]) => void;
    /** Writes an error and any associated details. */
    error: (message: string, ...details: unknown[]) => void;
}
/** API passed to the default initializer exported by main.mjs. */
export interface PluginAPI {
    /** Reads bytes from packaged assets or the plugin's private data directory. */
    readFile: (path: string) => Uint8Array;
    /** Writes bytes to a relative path in the plugin's private data directory. */
    writeFile: (path: string, data: Uint8Array) => void;
    /** Lists saved checkpoint metadata for a page. */
    getHistory: (pageId: number) => import('./CheckpointModel').CheckpointSummary[];
    /** Saves a manual checkpoint of the current page. */
    createCheckpoint: (pageId: number, message?: string) => Promise<import('./CheckpointModel').CheckpointSummary>;
    /** Restores a saved page checkpoint and returns the resulting page changes. */
    restoreCheckpoint: (checkpointId: number) => Promise<import('./StorageModel').PageChanges>;
    /** Lists registered accounts on the host. */
    getAccounts: () => import('./HostingSecurity').HostingAccount[];
    /** Updates a registered account's name or appearance. */
    updateAccount: (id: string, changes: {
        /** Replacement username for the account. */
        username?: string;
        /** Replacement display color for the account. */
        color?: string;
        /** Replacement display icon for the account. */
        icon?: IconName;
    }) => void;
    /** Registers a plugin calendar for use in Timelines and date fields. */
    registerCalendar: (calendar: import('./Timeline').Calendar) => void;
    /** Adds a command that inserts an element or runs a server callback. */
    registerSlashCommand: (command: PluginSlashCommand, callback?: (context: PluginKeybindingContext & {
        /** ID of the page where the command was invoked, when available. */
        pageId?: number;
    }) => void | Promise<void>) => void;
    /** Registers a recurring background callback while the plugin is running. */
    registerScheduledJob: (job: {
        /** Unique identifier for the job within the plugin. */
        id: string;
        /** Time in milliseconds between scheduled runs. */
        intervalMs: number;
    }, callback: () => void | Promise<void>) => void;
    /** Registers an authenticated HTTP endpoint with request validation. */
    registerWebhookHandler: (id: string, schema: Record<string, unknown>, handler: (request: PluginHttpIncoming) => unknown | Promise<unknown>) => {
        /** URL of the registered endpoint. */
        url: string;
        /** Credential callers use to authenticate to the endpoint. */
        token: string;
    };
    /** Sends a request to a destination allowed by the plugin's permissions. */
    sendHttpRequest: (url: string, options?: PluginHttpOptions) => Promise<PluginHttpResponse>;
    /** Logging functions scoped to this plugin. */
    logger: PluginLogger;
    /** Registers an event callback and returns a function that unsubscribes it. */
    subscribe: <Event extends keyof PluginEvents>(event: Event, callback: (...args: PluginEvents[Event]) => Event extends 'beforeTemplateApply' ? void : void | Promise<void>) => () => void;
    /** Registers a default shortcut and the callback it invokes. */
    registerKeybinding: (binding: PluginKeybinding, callback: (context: PluginKeybindingContext) => void | Promise<void>) => void;
    /** Registers a setting and returns its saved value or default. */
    registerPreference: (preference: PluginPreference) => PluginPreferenceValue;
    /** Reads the current value of a registered setting. */
    getPreference: (id: string) => PluginPreferenceValue;
    /** Alias for sending a live notification with notify. */
    actionNotify: (notification: PluginNotification) => void;
    /** Sends a live notification. actionNotify remains an alias. */
    notify: (notification: PluginNotification) => void;
    /** Loads a detached page snapshot by its root-to-page path of IDs. */
    getPage: (pageIdsPath: number[]) => PageModel;
    /** Loads a detached active-World page by ID or root-to-page path. Does not emit onPageLoad. */
    loadPage: (page: number | number[]) => PageModel;
    /** Trusted server write using normal storage validation and committed lifecycle events. */
    savePage: (page: PluginPageInput) => PageModel;
    /** Lists attachment metadata in the active World. */
    getAttachments: () => AttachmentModel[];
    /** Reads the stored bytes of an attachment by ID. */
    loadAttachment: (attachmentId: string) => Uint8Array;
    /** Creates an attachment; add its returned ID to page content to reference it. */
    saveAttachment: (attachment: PluginAttachmentInput) => AttachmentModel;
    /** Adds a page template to the host's template picker. */
    registerTemplate: (template: PageModel) => void;
    /** Adds a control for inserting custom elements from the Style Bar. */
    registerStyleTool: (tool: StyleToolModel) => void;
    /** Adds a navigation button and its UI to the left panel (and mobile drawer). */
    registerTool: (tool: Omit<PluginTool, 'render'> & {
        /** Self-contained React function or function source for the panel tool. */
        render: string | ((props: PluginToolRenderProps) => unknown);
    }) => void;
    /** Registers a browser renderer for a custom editor element subtype. */
    registerCustomElement: (element: CustomElementModel) => void;
    /** Registers a browser renderer for a custom editor element subtype. */
    registerComponent: (element: CustomElementModel) => void;
    /** Registers an SVG icon for use by the plugin and host. */
    registerIcon: (icon: CustomIcon) => void;
    registerImporter: {
        /** Adds an import action whose callback receives file text and can return pages. */
        (fileExtension: string, menuStr: string, callback: (fileData: string) => PageModel | Omit<PageModel, '_computed'> | Omit<PageModel, '_computed'>[] | void | Promise<PageModel | Omit<PageModel, '_computed'> | Omit<PageModel, '_computed'>[] | void>): void;
        /** Opens an already registered dialog in the client with the local file text as data.fileData. */
        (fileExtension: string, menuStr: string, dialogId: string): void;
    };
    /** Adds an export action whose callback can download the output. */
    registerExporter: {
        /** Registers an action that exports a single page. */
        (scope: 'page', fileExtension: string, menuStr: string, callback: (page: PageModel) => void | Promise<void>): void;
        /** Registers an action that exports a whole World. */
        (scope: 'world', fileExtension: string, menuStr: string, callback: (world: WorldModel) => void | Promise<void>): void;
    };
    /** A self-contained browser React function, using the same source contract as custom elements. */
    registerDialog: <Props>(id: string, render: string | ((props: Props) => unknown)) => void;
    /** Opens a registered plugin dialog in the client with an optional data payload. */
    openDialog: (id: string, data?: unknown) => void;
    /** Queues a client download for the current plugin action. */
    downloadFile: (filename: string, data: string | Uint8Array, mediaType?: string) => void;
}
/** Capabilities a plugin requests or receives from the host. */
export interface PluginPermissions {
    /** Required for all registrations that add visible UI, including when fullServer is granted. */
    extendUI?: boolean;
    /** Level of access to packaged assets and the plugin's private storage. */
    files?: 'read' | 'write';
    /** Level of access to standard World pages and their lifecycle events. */
    notes?: 'read' | 'write';
    /** Level of access to page checkpoint history. */
    history?: 'read' | 'write';
    /** Level of access to Event List pages and their lifecycle events. */
    events?: 'read' | 'write';
    /** Level of access to account data and user lifecycle events. */
    accounts?: 'read' | 'write';
    /** Level of access to World attachment metadata and bytes. */
    attachments?: 'read' | 'write';
    /** Allows registering authenticated plugin HTTP endpoints. */
    receiveHttp?: boolean;
    /** Exact destination hostnames, optional ports; '*' permits every HTTP destination. 'self' permits plugin HTTP endpoints on this server. */
    sendHttp?: string[];
    /** Allows sending live notifications to connected clients. */
    notifications?: boolean;
    /** Allows running scheduled background callbacks. */
    background?: boolean;
    /** Grants unrestricted access to the server process when explicitly approved. */
    fullServer?: boolean;
}
/** Access granted after reviewing a particular plugin release. */
export interface PluginPermissionApproval {
    /** Plugin version whose permissions were reviewed. */
    version: string;
    /** Capabilities actually approved for this plugin. */
    permissions: PluginPermissions;
    /** The full request reviewed by the user; required when approving a subset. */
    requestedPermissions?: PluginPermissions;
    /** Confirmation text supplied when granting full server access. */
    fullServerAcknowledgement?: string;
}
/** Command contributed to the editor's slash menu. */
export interface PluginSlashCommand {
    /** Stable command identifier within the plugin. */
    id: string;
    /** Command name displayed in the slash menu. */
    label: string;
    /** Optional help text displayed with the command. */
    description?: string;
    /** Custom element inserted at the caret instead of invoking a server callback. */
    element?: ParacosmCustomElement;
}
/** Options for an outgoing plugin HTTP request. */
export interface PluginHttpOptions {
    /** HTTP verb to use for the request. */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    /** HTTP headers added to the request. */
    headers?: Record<string, string>;
    /** Optional payload sent with the request. */
    body?: unknown;
}
/** Response returned from an outgoing plugin HTTP request. */
export interface PluginHttpResponse {
    /** HTTP status code returned by the destination. */
    status: number;
    /** Headers returned by the destination. */
    headers: Record<string, string>;
    /** Response body returned as text. */
    body: string;
}
/** Request data supplied to a registered plugin HTTP handler. */
export interface PluginHttpIncoming {
    /** HTTP verb of the incoming request. */
    method: string;
    /** Parsed incoming body passed to the handler. */
    body: unknown;
    /** Parsed query parameters supplied by the caller. */
    query: Record<string, unknown>;
}
