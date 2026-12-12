// Generated from Paracosm public models. Do not edit by hand.
import { BaseEditor, type Text as SlateText, Range as SlateRange } from 'slate';
import { HistoryEditor } from 'slate-history';
import { ReactEditor } from 'slate-react';
import { RelationshipModel } from './LinkModel';
import type { TextSize } from './textSizes';
import type { HostingRole } from './HostingSecurity';
import { IconModel } from './IconModel';
import type { TableChartSettings } from './tableChart';
import type { TableCellSpan, TablePreviewLayout } from './tableLayout';
import type { NodeViewSettings, NodeViewState } from './nodeView';
import type { BlockLayout } from './blockLayout';
import type { ColumnMode } from './columnLayout';
import type { EventNoteField, TimelineEvent } from './Timeline';
/** A line-owned event whose initial dates use its selected Timeline's coordinates. */
export type SyncedEvent = Pick<TimelineEvent, 'id' | 'timestamp' | 'endTimestamp' | 'dependency' | 'approximate' | 'omittedDateUnits' | 'omittedEndDateUnits' | 'icon'> & {
    pageId: number;
    timelineId: string;
    listId: number;
};
/** A Slate text leaf carrying Paracosm formatting, comments, or transient decorations. */
export interface ParacosmLeaf extends SlateText {
    /** Comments attached to this text or its zero-width anchor. */
    comments?: TextComment[];
    /** Transient syntax decoration; never persisted as a document mark. */
    syntax?: string;
    /** Transient decoration for words accepted by this World's dictionary. */
    dictionaryWord?: boolean;
    /** Transient decoration for words flagged by this World's Deadnames list. */
    deadname?: boolean;
    /** Named relative size used to render the text. */
    textSize?: TextSize;
    /** Whether to render the text in bold. */
    bold?: boolean;
    /** Whether to render the text in italics. */
    italic?: boolean;
    /** Default text that uses reduced opacity until the user edits it. */
    fillerText?: boolean;
    /** Whether to underline the text. */
    underline?: boolean;
    /** Whether to draw a line through the text. */
    strikethrough?: boolean;
    /** Whether to draw a line above the text. */
    overline?: boolean;
    /** Whether to raise and shrink the text as superscript. */
    superscript?: boolean;
    /** Whether to lower and shrink the text as subscript. */
    subscript?: boolean;
    /** Whether to render the text as inline code. */
    inlineCode?: boolean;
    /** Language used to highlight inline code. */
    inlineCodeLanguage?: string;
    /** Whether to hide the text behind an inline spoiler. */
    spoiler?: boolean;
    /** Roles allowed to reveal this inline spoiler. */
    spoilerRoles?: HostingRole[];
    /** Account or guest IDs excluded from this inline spoiler. */
    spoilerExcludedUsers?: string[];
    /** Account group IDs excluded from this inline spoiler. */
    spoilerExcludedGroups?: string[];
    /** Server-generated placeholder; never contains the restricted content. */
    spoilerRedacted?: boolean;
    /** Background highlight color applied to the text. */
    highlight?: string;
    /** CSS background image used to decorate a search match. */
    hazardBackground?: string;
    /** Which search scopes matched this text. */
    searchDecoration?: 'global' | 'local' | 'combined';
    /** Whether this is the currently selected search result. */
    currentSearchMatch?: boolean;
    /** CSS border used to emphasize the decorated text. */
    border?: string;
    /** Foreground color of the text. */
    fontColor?: string;
}
/** A Slate range that carries formatting or search decorations for rendering. */
export interface ParacosmRange extends SlateRange {
    /** Whether to render the text in bold. */
    bold?: boolean;
    /** Whether to render the text in italics. */
    italic?: boolean;
    /** Whether to underline the text. */
    underline?: boolean;
    /** Whether to draw a line through the text. */
    strikethrough?: boolean;
    /** Whether to draw a line above the text. */
    overline?: boolean;
    /** Whether to raise and shrink the text as superscript. */
    superscript?: boolean;
    /** Whether to lower and shrink the text as subscript. */
    subscript?: boolean;
    /** Whether to render the text as inline code. */
    inlineCode?: boolean;
    /** Language used to highlight inline code. */
    inlineCodeLanguage?: string;
    /** Whether to hide the text behind an inline spoiler. */
    spoiler?: boolean;
    /** Background highlight color applied to the text. */
    highlight?: string;
    /** CSS background image used to decorate a search match. */
    hazardBackground?: string;
    /** Which search scopes matched this text. */
    searchDecoration?: 'global' | 'local' | 'combined';
    /** Whether this is the currently selected search result. */
    currentSearchMatch?: boolean;
    /** CSS border used to emphasize the decorated text. */
    border?: string;
    /** Foreground color of the text. */
    fontColor?: string;
    /** Named relative size used to render the text. */
    textSize?: TextSize;
}
/** Horizontal alignment applied to text or block content. */
export type AlignDirection = 'left' | 'center' | 'right' | 'justify';
/** An ordinary rich-text paragraph. */
export type ParacosmParagraph = {
    /** Event generated from this line in an OutlineBlock. */
    syncedEvent?: SyncedEvent;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'paragraph';
    /** Saved indentation level for the paragraph. */
    indent?: number;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Inline elements and text that make up the paragraph. */
    children: ParacosmDescendent[];
};
/** Outline depth from level 1 through level 6. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
/** A heading that can be folded or targeted by an internal link. */
export type ParacosmHeading = {
    /** Event generated from this heading in an OutlineBlock. */
    syncedEvent?: SyncedEvent;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'heading';
    /** Saved indentation level for the heading. */
    indent?: number;
    /** Outline level used for rendering and navigation. */
    level: HeadingLevel;
    /** Legacy saved fold state; editor views use private heading fold stores. */
    collapsed?: boolean;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Inline elements and text that make up the heading title. */
    children: ParacosmDescendent[];
};
/** A block quote with rich-text content. */
export type ParacosmQuote = {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'quote';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Document nodes inside the quote. */
    children: ParacosmDescendent[];
};
/** Identifier of a built-in or user-defined admonition style. */
export type AdmonitionKind = string;
/** A block of content that can be hidden or restricted by the host. */
export type ParacosmSpoiler = {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'spoiler';
    /** Omitted permits every role. Owners always retain access. */
    spoilerRoles?: HostingRole[];
    /** Account or guest IDs excluded from the spoiler. */
    spoilerExcludedUsers?: string[];
    /** Account group IDs excluded from the spoiler. */
    spoilerExcludedGroups?: string[];
    /** Marks a server-generated placeholder for restricted content. */
    spoilerRedacted?: boolean;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Document nodes inside the spoiler. */
    children: ParacosmDescendent[];
};
/** A callout block styled by its admonition definition. */
export type ParacosmAdmonition = {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'admonition';
    /** ID of the admonition definition used to render the callout. */
    kind: AdmonitionKind;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Document nodes inside the callout. */
    children: ParacosmDescendent[];
};
/** Tab key behavior for a code block, using tabs or a fixed number of spaces. */
export type CodeIndentation = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 'tab';
/** Arrangement of the source editor and preview for renderable code. */
export type CodeView = 'split' | 'split-right' | 'source' | 'preview';
/** A code block that can show source and a language-specific preview. */
export type ParacosmCode = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'code';
    /** Language identifier used to highlight or render the code. */
    language: string;
    /** Tab or space indentation configured for this code block. */
    indentation?: CodeIndentation;
    /** Source and preview layout for Mermaid diagrams. */
    mermaidView?: CodeView;
    /** Source and preview layout for Markdown. */
    markdownView?: CodeView;
    /** Source and preview layout for LaTeX. */
    latexView?: CodeView;
    /** Source and preview layout for HTML. */
    htmlView?: CodeView;
    /** Source and preview layout for JavaScript. */
    jsView?: CodeView;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Slate descendants storing the code's source text. */
    children: ParacosmDescendent[];
};
/** An image block with an optional attachment source and clickable pins. */
export type ParacosmImage = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'image';
    /** When present, use the shared attachment bytes; url stays empty. */
    attachmentId?: string;
    /** Image URL or data URL when the image is independent of a stored attachment. */
    url: string;
    /** Preferred rendered width in CSS pixels; height follows the image aspect ratio. */
    width?: number;
    /** Fill the available width while retaining the preferred size. */
    fullWidth?: boolean;
    /** Whether nearby text can wrap around the aligned image. */
    wrapText?: boolean;
    /** Alternative text describing the image. */
    alt?: string;
    /** Coordinates are fractions of the image dimensions, independent of layout. */
    pins?: {
        /** Stable ID of the pin on this image. */
        key: string;
        /** Horizontal position as a fraction of the image width. */
        x: number;
        /** Vertical position as a fraction of the image height. */
        y: number;
        /** Internal page link or external URL opened by the pin. */
        link: ParacosmLink | ParacosmHyperlink;
    }[];
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** An editable Draw.io diagram with a saved preview. */
export type ParacosmDrawio = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'drawio';
    /** Draw.io source document stored as XML. */
    xml: string;
    /** Saved image used to display the diagram without opening the editor. */
    preview?: string;
    /** Clickable link regions aligned to the saved preview. */
    linkMap?: DrawioLinkMap;
    /** Display title of the diagram. */
    title: string;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** A file block with optional preview settings for tabular data. */
export type ParacosmAttachment = {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'attachment';
    /** ID of the shared attachment containing the file bytes. */
    attachmentId: string;
    /** Display name of the file in the editor. */
    filename: string;
    /** Preferred height of the inline attachment preview in CSS pixels. */
    height?: number;
    /** Chart settings for a supported tabular attachment. */
    chart?: TableChartSettings;
    /** Saved column widths and row heights for a CSV preview. */
    tableLayout?: TablePreviewLayout;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
export type SnippetSource = ParacosmLink | (ParacosmHyperlink & {
    id?: never;
    heading?: never;
});
/** An embedded preview of content from a page, heading section, or event. */
export type ParacosmSnippet = {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'snippet';
    /** Internal reference to the page, heading section, or event to embed. */
    source: SnippetSource;
    /** Preferred height of the inline snippet in CSS pixels. */
    height: number;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** SVG geometry used as a click target in a diagram preview. */
export type DrawioLinkShape = {
    /** SVG shape element used for the hit region. */
    type: 'path' | 'rect' | 'circle' | 'ellipse' | 'polygon' | 'polyline' | 'line';
    /** SVG attributes defining the shape's geometry and placement. */
    attributes: Record<string, string>;
};
/** Clickable regions extracted from a Draw.io diagram and its rendered preview. */
export type DrawioLinkMap = {
    /** SVG viewBox that places regions over the preview. */
    viewBox: string;
    /** Clickable regions associated with shapes in the diagram. */
    regions: {
        /** Text label used to identify or resolve the linked note. */
        label: string;
        /** ID of the originating Draw.io cell, when available. */
        cellId?: string;
        /** Page path saved on a shape with an explicit page target. */
        pagePath?: string;
        /** SVG shapes defining this region's clickable area. */
        shapes: DrawioLinkShape[];
    }[];
};
/** A comment or reply attached To's Slate content. */
export type TextComment = {
    /** Stable ID used to update, reply to, or react to the comment. */
    id: string;
    /** Authored comment body. */
    text: string;
    /** Selected note text captured when the comment was created. */
    quote: string;
    /** Replies point directly to the original comment; threads are flat. */
    threadId?: string;
    /** Optional for comments saved before attribution was introduced. */
    author?: {
        /** Author's account or guest ID. */
        id: string;
        /** Author's recorded display name. */
        name: string;
        /** Whether the comment was posted as a guest. */
        guest?: boolean;
    };
    /** Creation time in Unix milliseconds. */
    createdAt?: number;
    /** Emoji reactions grouped by emoji. */
    reactions?: {
        /** Emoji used for this reaction. */
        emoji: string;
        /** Users who added the emoji reaction. */
        users: {
            /** Account or guest ID of the reacting user. */
            id: string;
            /** Recorded display name of the reacting user. */
            name: string;
            /** Whether the reacting user is a guest. */
            guest?: boolean;
        }[];
    }[];
};
/** A visual divider between sections of a note. */
export type ParacosmHorizontalRule = {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'horizontal-rule';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** An editable Excalidraw canvas with a base scene and incremental edits. */
export type ParacosmExcalidraw = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'drawing';
    /** Serialized base scene. Use readDrawingScene to include incremental edits. */
    scene?: string;
    /** Incremental scene entries, scoped to the base scene JSON. */
    [entry: `sceneElement:${string}`]: string | undefined;
    /** Incremental serialized drawing file entries scoped to the base scene. */
    [entry: `sceneFile:${string}`]: string | undefined;
    /** Incremental serialized drawing state entries scoped to the base scene. */
    [entry: `sceneState:${string}`]: string | undefined;
    /** Inline canvas height in CSS pixels. */
    height?: number;
    /** Decorative paper behind the canvas, separate from drawing elements. */
    backgroundPattern?: 'none' | 'notebook' | 'grid' | 'hex';
    /** Scale of the decorative canvas pattern. */
    backgroundPatternSize?: 'small' | 'medium' | 'large';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** Optional character limits for an entered text value. */
export type FormTextLimits = {
    /** Minimum length when the field has a value. */
    minLength?: number;
    /** Maximum length. */
    maxLength?: number;
};
/** The answer saved for one repeated instance of a form field. */
export type FormEntry = {
    value: string | number | boolean | Record<string, FormCheckboxValue>;
    entryData?: Record<string, unknown>;
    selectedPageId?: number;
    otherSelected?: boolean;
    answered?: boolean;
    strokes?: SignatureStroke[];
};
export type FormFieldSettings = {
    /** Highlight the field when an answer is missing. */
    required?: boolean;
} & Partial<Record<`formEntry:${string}`, FormEntry>>;
/** A single-line text form control embedded inline with rich text. */
export type ParacosmInlineFormField = FormFieldSettings & FormTextLimits & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'inline-form-field';
    /** Display label of the form field. */
    label: string;
    /** Saved manual text value. */
    value: string;
    /** JavaScript calculation; the saved value is retained for returning to manual entry. */
    formula?: string;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** A text form control occupying its own block. */
export type ParacosmBlockFormField = FormFieldSettings & FormTextLimits & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'block-form-field';
    /** Display label of the form field. */
    label: string;
    /** Saved manual text value. */
    value: string;
    /** JavaScript calculation; results are derived, never saved into value. */
    formula?: string;
    /** Whether manual input can span multiple lines. */
    multiline?: boolean;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** Inline or block form field with a text value. */
export type ParacosmTextFormField = ParacosmInlineFormField | ParacosmBlockFormField;
/** Where a choice-based form field gets its options. */
export type FormSelectSource = {
    /** Uses a fixed list configured directly in the field. */
    type: 'manual';
    /** Option labels and values available for manual selection. */
    options: string[];
} | {
    /** Uses pages carrying a configured hashtag as options. */
    type: 'hashtag';
    /** Hashtag matched when looking up available pages. */
    hashtag: string;
} | {
    /** Uses account profile pages as options. */
    type: 'account';
};
/** A dropdown form field with options from a configured source. */
export type ParacosmFormSelect = FormFieldSettings & FormTextLimits & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-select';
    /** Display label of the form field. */
    label: string;
    /** Selected label, retained for portable exports and unavailable options. */
    value: string;
    /** Configuration for resolving the available choices. */
    source: FormSelectSource;
    /** Hashtag choices retain their identity through page renames. */
    selectedPageId?: number;
    /** Offer an editable Other choice in addition to the listed options. */
    allowOther?: boolean;
    /** The saved value is text entered under Other. */
    otherSelected?: boolean;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** A switch for a single boolean form value. */
export type ParacosmFormToggle = FormFieldSettings & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-toggle';
    /** Display label of the form field. */
    label: string;
    /** Whether the switch is on. */
    value: boolean;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** Direction in which the field's option controls are arranged. */
export type FormOptionLayout = 'vertical' | 'horizontal';
/** Shared stored state of a checkbox, including mixed and error states. */
export type FormCheckboxValue = boolean | 'indeterminate' | 'error';
/** A single-choice field that displays options as radio buttons. */
export type ParacosmFormRadio = Omit<ParacosmFormSelect, 'type' | 'allowOther' | 'otherSelected' | keyof FormTextLimits> & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-radio';
    /** Direction in which the radio buttons are arranged. */
    layout: FormOptionLayout;
};
/** A single checkbox with support for mixed and error states. */
export type ParacosmFormCheckbox = Omit<ParacosmFormToggle, 'type' | 'value'> & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-checkbox';
    /** Saved checkbox state. */
    value: FormCheckboxValue;
};
/** One independently selectable item in a checkbox or toggle list. */
export type FormListOption = {
    /** Stable item ID used as the key in the field value. */
    id: string;
    /** Display label of the item. */
    label: string;
};
/** A form field with an independent boolean switch for each configured option. */
export type ParacosmFormTogglelist = Omit<ParacosmFormToggle, 'type' | 'value'> & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-togglelist';
    /** Direction in which the switches are arranged. */
    layout: FormOptionLayout;
    /** Option definitions presented by the field. */
    options: FormListOption[];
    /** Saved switch states keyed by option ID. */
    value: Record<string, boolean>;
};
/** A form field with a checkbox for each configured option. */
export type ParacosmFormChecklist = Omit<ParacosmFormTogglelist, 'type' | 'value'> & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-checklist';
    /** Saved checkbox states keyed by option ID. */
    value: Record<string, FormCheckboxValue>;
};
/** A numeric form field controlled by a bounded slider. */
export type ParacosmFormSlider = FormFieldSettings & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-slider';
    /** Display label of the form field. */
    label: string;
    /** Numeric value selected on the slider. */
    value: number;
    /** A new slider starts at its minimum before the user chooses a value. */
    answered?: boolean;
    /** Smallest allowed slider value. */
    min: number;
    /** Largest allowed slider value. */
    max: number;
    /** Increment between selectable slider values. */
    step?: number;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** A date input that uses a user-configured Paracosm Calendar. */
export type ParacosmFormDate = FormFieldSettings & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'form-date';
    /** Display label of the form field. */
    label: string;
    /** Keep the configured Calendar with the field for portable copies and exports. */
    calendar: import('./Timeline').Calendar;
    /** Calendar prime units from its origin; an empty string is unanswered. */
    value: number | '';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
export type ParacosmInlineCalendar = Omit<ParacosmFormDate, 'type' | 'blockLayout'> & {
    type: 'inline-calendar';
};
/** Points in canvas-relative coordinates between zero and one. */
export type SignatureStroke = [number, number][];
/** A handwritten signature occupying its own form block. */
export type ParacosmFormSignature = FormFieldSettings & {
    type: 'form-signature';
    blockLayout?: BlockLayout;
    label: string;
    value: boolean;
    strokes: SignatureStroke[];
    textAlign?: AlignDirection;
    children: ParacosmLeaf[];
};
/** Signature format used by older documents. */
export type ParacosmInlineSignature = Omit<ParacosmFormSignature, 'type' | 'blockLayout'> & {
    type: 'inline-signature';
};
export type FormNumberLimits = {
    digits?: number;
    decimalPlaces?: number;
    min?: number;
    max?: number;
};
export type ParacosmInlineNumber = FormFieldSettings & FormNumberLimits & {
    type: 'inline-number';
    label: string;
    value: number | '';
    textAlign?: AlignDirection;
    children: ParacosmLeaf[];
};
/** An editable template repeated by a JavaScript query on frozen pages. */
export type ParacosmFormGroupBlock = {
    type: 'form-group-block';
    label: string;
    query: string;
    blockLayout?: BlockLayout;
    textAlign?: AlignDirection;
    children: ParacosmElement[];
};
/** Any interactive form control supported in a Slate note. */
export type ParacosmFormField = ParacosmTextFormField | ParacosmFormSelect | ParacosmFormToggle | ParacosmFormSlider | ParacosmFormRadio | ParacosmFormCheckbox | ParacosmFormTogglelist | ParacosmFormChecklist | ParacosmFormDate | ParacosmInlineCalendar | ParacosmFormSignature | ParacosmInlineSignature | ParacosmInlineNumber | ParacosmCustomInlineForm;
/** An embedded graph of page links, relationships, or proximity connections. */
export type ParacosmNodeView = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'node-view';
    /** Data source, layout, and filters used to build the graph. */
    settings: NodeViewSettings;
    /** Whether the filter controls are collapsed. */
    filtersHidden?: boolean;
    /** Saved camera, selection, and node positions. */
    viewState?: NodeViewState;
    /** Height of the inline graph in CSS pixels. */
    height: number;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** A live table of pages or Timeline events matching a saved query. */
export type ParacosmFilterBlock = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'filter-block';
    /** Saved query used to match notes. */
    filter: string;
    /** Kinds of notes included in the query. */
    sources?: import('./filterBlock').ResultSources;
    /** Columns shown in the result table. */
    columns?: import('./filterBlock').FilterColumn[];
    /** Saved sorting and column filter values. */
    tableState?: import('./filterBlock').FilterTableState;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** An embedded view of a Timeline and its filtered events. */
export type ParacosmTimelineView = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'timeline-view';
    /** Orientation or list layout of the Timeline. */
    view?: import('./Timeline').TimelineViewMode;
    /** Whether the filter controls are collapsed. */
    filtersHidden?: boolean;
    /** Saved event filters and viewport for this Timeline block. */
    settings: {
        /** ID of the displayed Timeline. */
        timelineId: string;
        /** Saved filters for the Timeline view. */
        filters: import('./Timeline').TimelineFilters;
        /** Whether all visible dependency arrows are shown without hovering. */
        showDependencies?: boolean;
        moveScope?: import('./Timeline').TimelineMoveScope;
        /** Calendar unit used to group or label the time axis. */
        unitId?: string;
        /** Saved viewport anchor in calendar prime units. */
        start?: number;
        /** Pixel offset of the viewport anchor used to restore scroll position. */
        startOffset?: number;
        /** Saved scale of the time axis. */
        zoom?: number;
        /** Saved pane filters for a multi-pane Timeline view. */
        panes?: {
            /** Stable ID of the Timeline pane. */
            id: string;
            /** Event filters applied to this pane. */
            filters: import('./Timeline').TimelineFilters;
        }[];
    };
    /** Height of the inline Timeline in CSS pixels. */
    height: number;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** Plugin markup surrounds editable children at its {{children}} placeholder. */
type CustomElementProperties = {
    /** Plugin-defined renderer key for the custom element. */
    subtype: string;
    /** Plugin markup for displaying the element. */
    html: string;
    /** Optional plugin-defined state saved with the element. */
    data?: Record<string, unknown>;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
};
/** A plugin element with editable children that flows within a text line. */
export type ParacosmCustomInlineText = CustomElementProperties & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'custom-inline-text';
    /** Editable inline nodes rendered inside the custom element. */
    children: ParacosmDescendent[];
};
/** A plugin-rendered element that flows within a text line. */
export type ParacosmCustomInlineVoid = CustomElementProperties & {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'custom-inline-void';
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** A plugin-rendered form field that exposes a numeric answer to the page. */
export type ParacosmCustomInlineForm = CustomElementProperties & FormFieldSettings & {
    type: 'custom-inline-form';
    label: string;
    value: number | '';
    /** Plugin-owned answer data, stored independently for each repeated form entry. */
    entryData?: Record<string, unknown>;
    children: ParacosmLeaf[];
};
/** A plugin block that renders editable document content. */
export type ParacosmCustomBlockText = CustomElementProperties & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'custom-block-text';
    /** Editable document nodes rendered inside the custom block. */
    children: ParacosmDescendent[];
};
/** A plugin-rendered block with a Slate void placeholder. */
export type ParacosmCustomBlockVoid = CustomElementProperties & {
    blockLayout?: BlockLayout;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'custom-block-void';
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** Any inline or block Slate element rendered by a plugin. */
export type ParacosmCustomElement = ParacosmCustomInlineText | ParacosmCustomInlineVoid | ParacosmCustomInlineForm | ParacosmCustomBlockText | ParacosmCustomBlockVoid;
/** A cell in a rich-text table, optionally calculated by a formula. */
export type ParacosmTableCell = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'table-cell';
    /** JavaScript source without the leading equals sign. Results are derived locally. */
    formula?: string;
    /** Optional background color for this cell. */
    backgroundColor?: string;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Rich-text content authored in the cell. */
    children: ParacosmDescendent[];
};
/** A table row containing Slate table cells. */
export type ParacosmTableRow = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'table-row';
    /** Custom row height in CSS pixels. */
    height?: number;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Cells ordered from left to right. */
    children: ParacosmTableCell[];
};
/** A rich-text table with optional formatting, formulas, and charting. */
export type ParacosmTable = {
    blockLayout?: BlockLayout;
    /** Treat this block as the page itself; templates and undo retain this role. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'table';
    /** Whether the first row is styled as a header. */
    header?: boolean;
    /** Whether the first column is styled as a label column. */
    labelColumn?: boolean;
    /** Whether to shade alternating rows. */
    alternatingColor?: boolean;
    /** Saved column widths as percentages. */
    widths?: number[];
    /** Merged rectangles anchored at their top-left cell. Covered grid cells are kept empty. */
    cellSpans?: TableCellSpan[];
    /** Optional chart configuration derived from the table's data. */
    chart?: TableChartSettings;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Table rows in display order. */
    children: ParacosmTableRow[];
};
/** One editable content column within a multi-column block. */
export type ParacosmColumn = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'column';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Document nodes stored in this column. */
    children: ParacosmDescendent[];
};
/** A block of side-by-side editable content columns. */
export type ParacosmColumns = {
    blockLayout?: BlockLayout;
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'columns';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Saved height of the inline columns block in CSS pixels. */
    height: number;
    /** How this block lays out the content of its columns. */
    mode?: ColumnMode;
    /** Saved widths of the columns as percentages. */
    widths: number[];
    /** Content columns in left-to-right order. */
    children: ParacosmColumn[];
};
export type ParacosmTab = {
    type: 'tab';
    id: string;
    label: string;
    textAlign?: AlignDirection;
    children: ParacosmDescendent[];
};
export type ParacosmTabs = {
    type: 'tabs';
    placement: 'top' | 'left';
    blockLayout?: BlockLayout;
    textAlign?: AlignDirection;
    children: ParacosmTab[];
};
/** Distinguish headings with identical names by their occurrence in the note. */
export type HeadingReference = {
    /** Heading title used to find the destination. */
    text: string;
    /** Zero-based index among headings with the same title. */
    occurrence: number;
};
/** An internal link to a World page, a heading, or an attachment. */
export type ParacosmLink = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'link';
    /** Displayed link text. */
    label: string;
    /** Unresolved imported reference; bind to an ID when a unique matching title appears. */
    targetName?: string;
    /** False follows the destination title; absent supports links made by older versions. */
    customLabel?: boolean;
    /** ID of the linked page. */
    id: number;
    /** Optional heading target within the linked page. */
    heading?: HeadingReference;
    /** Optional attachment ID used as the destination. */
    attachmentId?: string;
    /** @deprecated Legacy import/history metadata; current links have no relationship. */
    relationship?: RelationshipModel;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Children retained for Slate's inline void representation. */
    children: ParacosmDescendent[];
};
/** An inline comment location with no document text of its own. */
export type ParacosmCommentAnchor = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'comment-anchor';
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Slate leaf holding the comment at a zero-width position. */
    children: ParacosmLeaf[];
};
/** An inline hashtag that can be indexed or used by filters. */
export type ParacosmHashtag = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'hashtag';
    /** Tag text stored without the leading hash. */
    label: string;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Children retained for Slate's inline void representation. */
    children: ParacosmDescendent[];
};
/** An inline link to a URL. */
export type ParacosmHyperlink = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'hyperlink';
    /** Destination URL opened by the hyperlink. */
    url: string;
    /** Displayed hyperlink text. */
    label: string;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Children retained for Slate's inline void representation. */
    children: ParacosmLeaf[];
};
/** An inline icon embedded in rich text. */
export type ParacosmIcon = {
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'icon';
    /** Text label associated with the icon. */
    label: string;
    /** Icon name and color to render. */
    icon: IconModel;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Placeholder leaves required by Slate for the void element. */
    children: ParacosmLeaf[];
};
/** Ordered, unordered, or task list kind. */
export type ListType = 'ordered-list' | 'unordered-list' | 'todo-list';
/** To-do checkbox state, including strings read from older documents. */
export type TodoState = FormCheckboxValue | 'empty' | 'checked';
/** A list block containing list items. */
export type ParacosmList = {
    /** Marks this block as the page itself when it is the sole top-level node. */
    pageRoot?: true;
    /** Determines the markers and behavior of the list. */
    type: ListType;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** List item descendants in document order. */
    children: ParacosmDescendent[];
};
/** One item in an ordered, unordered, or to-do list. */
export type ParacosmListItem = {
    /** Event generated from this item in an OutlineBlock. */
    syncedEvent?: SyncedEvent;
    /** Slate element kind used to select its renderer and editing behavior. */
    type: 'list-item';
    /** Absent means unchecked. New edits save a FormCheckboxValue. */
    todoState?: TodoState;
    /** Metadata for a Timeline event stored in an Event List. */
    timelineEvent?: Omit<TimelineEvent, EventNoteField>;
    /** Horizontal alignment override for the element. */
    textAlign?: AlignDirection;
    /** Content of the item, including any nested lists. */
    children: ParacosmDescendent[];
};
/** Container elements that hold document nodes in the Slate tree. */
export type ParacosmBranch = ParacosmParagraph | ParacosmOutlineBlock | ParacosmHeading | ParacosmQuote | ParacosmSpoiler | ParacosmCode | ParacosmList | ParacosmListItem | ParacosmAdmonition | ParacosmTable | ParacosmTableRow | ParacosmTableCell | ParacosmColumns | ParacosmColumn | ParacosmTabs | ParacosmTab | ParacosmFormGroupBlock | ParacosmCustomBlockText;
/** Editable document content with an optional Timeline alongside it. */
export type ParacosmOutlineBlock = {
    type: 'outline-block';
    pageRoot?: true;
    timelineId?: string;
    textAlign?: AlignDirection;
    children: ParacosmDescendent[];
};
/** A reusable procedure with measured inputs, ordered steps, and measured outputs. */
export type ParacosmRecipeBlock = {
    type: 'recipe-block';
    name?: string;
    /** Marks this recipe as the whole page. */
    pageRoot?: true;
    blockLayout?: BlockLayout;
    textAlign?: AlignDirection;
    inputs: import('./recipe').RecipeItem[];
    steps: import('./recipe').RecipeStep[];
    outputs: import('./recipe').RecipeItem[];
    children: ParacosmLeaf[];
};
/** A measured amount of a recipe input used inline in a procedure. */
export type ParacosmRecipeInput = {
    type: 'recipe-input';
    itemId: string;
    quantity: number;
    unit: import('./recipe').RecipeUnit;
    textAlign?: AlignDirection;
    children: [{
        text: '';
    }];
};
/** The shared timer placeholder. Running state is private to the person who starts it. */
export type TimerConfiguration = {
    mode: 'alarm';
    timestamp: number;
} | {
    mode: 'countdown';
    calendarId: string;
    fields: Record<string, string>;
};
export type ParacosmTimerBlock = {
    type: 'timer-block';
    id: string;
    preset?: TimerConfiguration;
    blockLayout?: BlockLayout;
    textAlign?: AlignDirection;
    children: ParacosmLeaf[];
};
/** All supported non-text nodes in a Paracosm Slate document. */
export type ParacosmElement = ParacosmBranch | ParacosmCommentAnchor | ParacosmLink | ParacosmHyperlink | ParacosmHashtag | ParacosmIcon | ParacosmImage | ParacosmHorizontalRule | ParacosmExcalidraw | ParacosmDrawio | ParacosmAttachment | ParacosmSnippet | ParacosmFormField | ParacosmNodeView | ParacosmTimelineView | ParacosmFilterBlock | ParacosmRecipeBlock | ParacosmRecipeInput | ParacosmTimerBlock | ParacosmCustomElement;
/** Any supported node that can appear in a Paracosm Slate document. */
export type ParacosmDescendent = ParacosmElement | ParacosmLeaf;
/** Slate editor with React bindings, undo history, and Paracosm element rendering. */
export type ParacosmEditor = BaseEditor & ReactEditor & HistoryEditor & {
    /** Local Slate rendering patch: retain context only for renderers using useElement/useSelected. */
    shouldProvideElementContext?: (element: ParacosmElement) => boolean;
};
declare module 'slate' {
    /** Registers Paracosm's types for Slate's editor and element APIs. */
    interface CustomTypes {
        /** Editor type used by Slate operations and React bindings. */
        Editor: ParacosmEditor;
        /** Set of element types accepted by Slate operations. */
        Element: ParacosmElement;
    }
}
export {};
