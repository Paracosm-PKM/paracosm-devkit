// Generated from Paracosm public models. Do not edit by hand.
/** An SVG icon supplied by a user or plugin. */
export interface CustomIcon {
    /** Stable identifier used to reference the icon. */
    id: string;
    /** Display name of the icon. */
    name: string;
    /** SVG markup defining the icon. */
    svg: string;
}
export declare const MAX_CUSTOM_ICON_BYTES: number;
export declare const MAX_CUSTOM_ICONS = 256;
export declare const customIconUrl: (svg: string, color: string) => string;
