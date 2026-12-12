// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent, ParacosmListItem } from './ParacosmSlate';
import type { PageModel } from './PageModel';
import type { IconModel } from './IconModel';
import type { NoteModel } from './NoteModel';
/** Patterns repeat from timestamp zero. Children override the referenced unit's pattern. */
export interface CalendarInstance {
    /** Name of this occurrence, such as the name of a month. */
    name: string;
    /** Number of base units that make up this occurrence. */
    count: number;
    /** Replacement pattern for the base unit within this occurrence. */
    children?: CalendarInstance[];
}
/** Repeating exception to a Calendar unit's default instance pattern. */
export interface CalendarInstanceRule {
    /** Replace the instance at each matching zero-based unit number. Last match wins. */
    every: number;
    /** Zero-based unit number from which to count matching intervals. */
    offset?: number;
    /** Replacement instance used for each match. */
    instance: CalendarInstance;
}
/** Named unit in a Calendar, optionally composed of smaller units. */
export interface CalendarUnit {
    /** Stable ID used when referencing this unit. */
    id: string;
    /** Display name of the unit. */
    name: string;
    /** Filler text for this unit in an empty inline calendar field. */
    abbreviation?: string;
    /** ID of the next smaller unit, omitted for the prime unit. */
    baseUnitId?: string;
    /** Ordered pattern of named instances repeated by this unit. */
    instances: CalendarInstance[];
    /** Smaller units whose counts restart when this unit rolls over. */
    resetUnitIds?: string[];
    /** Repeating exceptions applied to the instance pattern. */
    instanceRules?: CalendarInstanceRule[];
}
/** Custom date system used by Timelines and form date fields. */
export interface Calendar {
    /** Stable ID referenced by Timelines and date values. */
    id: string;
    /** Display name of the Calendar. */
    name: string;
    /** Definitions for the units that make up the Calendar. */
    units: CalendarUnit[];
    /** Seconds per prime unit. Older calendars use 1. */
    secondsPerUnit?: number;
    /** Unit names in braces are replaced when printing dates. */
    dateFormat?: string;
}
/** Text, tag, and date criteria used to select events for a Timeline. */
export interface TimelineFilters {
    /** Text query matched against event notes. */
    text: string;
    /** Hashtags used to filter events. */
    tags: string[];
    /** Lower date bound in the Timeline's calendar prime units. */
    from?: number;
    /** Upper date bound in the Timeline's calendar prime units. */
    to?: number;
}
/** Vertical timeline, horizontal timeline, or event list presentation. */
export type TimelineViewMode = 'vertical' | 'horizontal' | 'list';
export type TimelineMoveScope = 'event' | 'dependents' | 'group';
/** A Calendar-aligned, filterable view of the events in an Event List. */
export interface Timeline {
    /** View policy, returned to World administrators only. */
    permissions?: import('../pagePermissions').ViewPermissions;
    /** Stable ID referenced by Timeline views. */
    id: string;
    /** Display name of the Timeline. */
    name: string;
    /** ID of the Calendar used to display event dates. */
    calendarId: string;
    /** Page ID of the underlying Event List. */
    eventListId: number;
    /** Default event filters for views of this Timeline. */
    filters: TimelineFilters;
    /** Event List coordinate -> calendar prime units: timestamp * scale + offset. */
    scale?: number;
    /** Calendar prime units added after scaling the stored event timestamp. */
    offset?: number;
}
/** Reference point used to align the dates of a new Timeline. */
export interface TimelineReference {
    /** ID of the existing Timeline used as the reference. */
    timelineId: string;
    /** Omit to use the reference Timeline's zero date. */
    eventId?: string;
    /** Date of the reference point in the new Timeline, in its prime units. */
    timestamp: number;
}
/** Editable Calendar and Timeline catalog with optional alignment and deletion instructions. */
export type TimelineCatalogInput = Omit<TimelineCatalog, 'timelines' | 'defaultTimelineId'> & {
    /** Set or clear the World's explicit default Timeline. */
    defaultTimelineId?: string | null;
    /** Timeline definitions with optional reference points for alignment. */
    timelines: (Timeline & {
        /** Existing Timeline or event used to resolve the new Timeline's origin. */
        reference?: TimelineReference;
    })[];
    /** IDs of Timelines to remove from the catalog. */
    deleteTimelineIds?: string[];
};
export declare const calendarSecondsPerUnit: (calendar: Calendar) => number;
export declare const timelineTimestamp: (timeline: Pick<Timeline, "scale" | "offset">, timestamp: number, inverse?: boolean) => number;
export declare function timelineEvent(event: TimelineEvent, timeline: Pick<Timeline, 'scale' | 'offset'>, inverse?: boolean): TimelineEvent;
/** Versioned collection of the World's Calendars and Timelines. */
export interface TimelineCatalog {
    /** Catalog revision used to detect concurrent changes. */
    revision: number;
    /** Calendar definitions available in the World. */
    calendars: Calendar[];
    /** Timeline definitions available in the World. */
    timelines: Timeline[];
    /** Explicit default Timeline. Null suppresses the single-Timeline fallback for a restricted catalog. */
    defaultTimelineId?: string | null;
}
export declare function defaultTimeline(catalog: TimelineCatalog): Timeline | undefined;
export interface TimelineEventDependency {
    /** Source event in the same Event List. */
    sourceId: string;
    /** Use the end of the source span. Otherwise use the source event's start. */
    sourceEndpoint?: 'end';
    /** Signed difference in Event List coordinates, or calendar prime units when projected. */
    offset: number;
}
export type TimelineDependencyEdge = TimelineEventDependency & {
    eventId: string;
};
/** A dated note stored in an Event List, with rich-text summary and details. */
export interface TimelineEvent extends NoteModel<string, 'summary' | 'details'> {
    /** The OutlineBlock document that owns the summary, details, and lifecycle. */
    outlinePageId?: number;
    /** Restrictions inherited from spoiler blocks around the source line. */
    outlineSourcePolicy?: import('../pagePermissions').ViewPermissions | null;
    /** Read-only placeholder returned when a Timeline may display the position but not the event. */
    unauthorized?: true;
    /** Authored hashtags indexed from the saved summary and details. */
    _computed?: {
        _tags: string[];
    };
    /** Alternative labels offered when inserting a link to this event. */
    standardAliases?: string[];
    /** Stable list insertion order for events sharing a timestamp. */
    listOrder?: string;
    /** Event start in Event List coordinates when stored, or in calendar prime units in a Timeline view. */
    timestamp: number;
    /** Places this event's start at an offset from another event's start. */
    dependency?: TimelineEventDependency;
    /** An uncertain date; omitted fields retain an anchor value for positioning. */
    approximate?: boolean;
    /** Unit IDs intentionally left unspecified in the start date. */
    omittedDateUnits?: string[];
    /** Unit IDs intentionally left unspecified in the end date. */
    omittedEndDateUnits?: string[];
    /** An event with an end date is displayed as a span. */
    endTimestamp?: number;
    /** Optional icon displayed for the event. */
    icon?: IconModel;
    /** Calendar interval used to represent an event placed in a date bucket. */
    bucket?: {
        /** ID of the Calendar in which the interval was defined. */
        calendarId: string;
        /** ID of the Calendar unit defining the interval. */
        unitId: string;
        /** Exclusive end of the interval in the same coordinate system as the event timestamp. */
        end: number;
        /** Original Timeline transformation used to restore exact interval boundaries. */
        coordinate?: {
            /** Multiplier used to convert Event List coordinates to Calendar prime units. */
            scale: number;
            /** Calendar prime units added after scaling the timestamp. */
            offset: number;
        };
    };
}
/** Names of the rich-text body fields on a Timeline event. */
export type EventNoteField = 'summary' | 'details';
/** A stored Event List item has metadata alongside its rich-text children. */
export type TimelineEventPlacement = Pick<TimelineEvent, 'timestamp' | 'endTimestamp' | 'listOrder'>;
export type TimelinePlacementChange = {
    id: string;
    before: TimelineEventPlacement;
    after: TimelineEventPlacement;
};
export type TimelinePlacementResult<T> = {
    result: T;
    placementChanges: TimelinePlacementChange[];
};
export type TimelineEventItem = ParacosmListItem & {
    timelineEvent: Omit<TimelineEvent, EventNoteField>;
};
export declare const isTimelineEventItem: (node: ParacosmDescendent) => node is TimelineEventItem;
export declare function withoutEventTagIndex(item: TimelineEventItem): TimelineEventItem;
/** Navigation summary of a page that stores Timeline events. */
export interface EventList {
    /** View policy, returned to World administrators only. */
    permissions?: import('../pagePermissions').ViewPermissions;
    /** ID of the page storing the event notes. */
    id: number;
    /** Display title of the Event List. */
    name: string;
}
export declare const emptyTimelineFilters: () => TimelineFilters;
export declare const isEventList: (page: {
    /** Page metadata containing the Event List marker. */
    meta: PageModel["meta"];
} | undefined) => boolean;
export declare const richText: (text?: string) => ParacosmDescendent[];
export declare function timelineEventId(url: string): string | undefined;
export declare const eventText: (nodes: ParacosmDescendent[], inline?: boolean) => string;
export declare const standardCalendarDateFormat = "{Year}-{Month}-{Day} {Hour}:{Minute}:{Second}";
/** Gregorian years use a common pattern and three periodic exceptions. */
export declare function defaultCalendar(): Calendar;
export declare const isBuiltInCalendar: (id: string) => id is "standard";
/** Upgrade saved built-in definitions, retaining the original ID and print format. */
export declare function upgradeBuiltInCalendar(calendar: Calendar): Calendar;
/** Coalesce the former built-in entries and keep all Timeline references connected. */
export declare function upgradeTimelineCatalog<T extends TimelineCatalog>(data: T): T;
/** Upgrade portable form snapshots and interval references when reading saved JSON. */
export declare function calendarJsonReviver(key: string, value: unknown): unknown;
export declare function validateCalendar(calendar: Calendar): void;
export declare const calendarPatternSize: (calendar: Calendar, unitId: string) => number;
/** The interval occupied by one occurrence of a Calendar unit. */
export interface CalendarBucket {
    /** Inclusive interval start in Calendar prime units. */
    start: number;
    /** Exclusive interval end in Calendar prime units. */
    end: number;
    /** Display label of this unit occurrence. */
    label: string;
    /** Zero-based occurrence number relative to the Calendar origin. */
    index: number;
    /** Zero-based position within the parent or configured rollover interval. */
    localIndex?: number;
}
export declare function calendarBucket(calendar: Calendar, unitId: string, timestamp: number): CalendarBucket;
/** Convert a signed, zero-based selected-unit ordinal to its prime-unit timestamp. */
export declare function calendarUnitStart(calendar: Calendar, unitId: string, index: number): number;
/** Description of one input in a Calendar-aware date picker. */
export interface CalendarDateTimeField {
    /** ID of the Calendar unit represented by the input. */
    unitId: string;
    /** Display name of the Calendar unit. */
    name: string;
    /** Signed for an outer unit; zero-based within its parent for a nested unit. */
    value: number;
    /** Highest allowed zero-based value for a bounded input. */
    max?: number;
    /** Explicit rollover origin for a unit on an independent branch. */
    origin?: string;
    /** Named choices available in the input. */
    options?: {
        /** Value assigned when this occurrence is selected. */
        value: number;
        /** Display name for the occurrence. */
        label: string;
    }[];
}
/** Calendar branches (such as Week beside Month) remain available and synchronized. */
export declare function calendarDateTimeFields(calendar: Calendar, timestamp: number): CalendarDateTimeField[];
/** Validate unit-name placeholders without interpreting literal delimiters as code. */
export declare function validateCalendarDateFormat(calendar: Calendar): void;
export declare function calendarDatePlaceholder(calendar: Calendar): string;
/** Use the same one-based numbering as the date picker for built-in days and months. */
export declare const calendarDateTimeDisplayOffset: (field: CalendarDateTimeField) => 1 | 0;
export declare function formatCalendarDate(calendar: Calendar, timestamp: number): string;
/** Change one calendar component, preserving smaller components and clamping shorter intervals. */
export declare function setCalendarDateTimeField(calendar: Calendar, timestamp: number, unitId: string, value: number): number;
export declare function validateFilters(filters: TimelineFilters): void;
export declare function filterEvents(events: TimelineEvent[], filters: TimelineFilters): TimelineEvent[];
/** Deterministic list placement, including multiple events at the same instant. */
export declare const timelineEventOrderKey: (event: TimelineEvent) => string;
export declare const compareTimelineEvents: (a: TimelineEvent, b: TimelineEvent) => number;
export declare function eventListContent(events: TimelineEvent[]): ParacosmDescendent[];
export declare function mapEventListItems(content: ParacosmDescendent[], project: (item: TimelineEventItem) => TimelineEventItem): ParacosmDescendent[];
export declare function readEventItem(item: TimelineEventItem, includeComputed?: boolean): TimelineEvent;
export declare function readEvents(content: ParacosmDescendent[], includeComputed?: boolean): TimelineEvent[];
/** Shift selected calendar ordinals, retaining smaller fields and clamping shorter instances. */
export declare function moveCalendarUnits(calendar: Calendar, unitId: string, timestamp: number, delta: number): number;
