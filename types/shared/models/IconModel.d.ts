// Generated from Paracosm public models. Do not edit by hand.
import type { icons as LucideIcons } from 'lucide-react';
/** Name of a Lucide icon available in the built-in icon set. */
export type LucideIconName = keyof typeof LucideIcons;
/** Exported name of a Material UI icon. */
export type MuiIconName = keyof typeof import('@mui/icons-material');
/** Material Symbols name in the prefixed format used in saved data. */
export type MaterialSymbolName = `material-symbols:${string}`;
/** Reference to a built-in, custom, or plugin-provided icon. */
export type IconName = LucideIconName | `mui:${MuiIconName}` | MaterialSymbolName | `custom:${string}` | `plugin:${string}`;
/** Icon reference and appearance used when rendering an item. */
export interface IconModel {
    /** Icon to render, including its provider prefix where required. */
    name: IconName;
    /** Color used to render the icon. */
    color: string;
}
