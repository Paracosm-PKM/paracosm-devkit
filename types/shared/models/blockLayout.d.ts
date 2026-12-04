// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmElement } from './ParacosmSlate';
export type BlockAlignment = 'left' | 'center' | 'right';
export type BlockLayout = {
    width?: number;
    align?: BlockAlignment;
    wrap?: boolean;
    fullWidth?: boolean;
};
export type LayoutBlock = Extract<ParacosmElement, {
    blockLayout?: BlockLayout;
}>;
export declare const MIN_BLOCK_WIDTH = 120;
export declare const MAX_BLOCK_WIDTH = 4096;
export declare const BLOCK_WRAP_GAP = 16;
export declare const DEFAULT_WRAPPED_WIDTH = "55%";
export declare const supportsBlockLayout: (element: ParacosmElement) => element is LayoutBlock;
export declare const blockWidth: (width: unknown) => number | undefined;
export declare const blockAlignment: (align: unknown, fallback?: BlockAlignment) => BlockAlignment;
/** Existing explicitly sized or wrapped blocks keep their layout until the user changes it. */
export declare const blockIsFullWidth: (layout?: BlockLayout) => boolean;
export declare const blockLayoutStyle: (layout: BlockLayout | undefined) => {
    boxSizing: "border-box";
    width: string | undefined;
    maxWidth: string;
    float: "left" | "right" | undefined;
    marginLeft: string | undefined;
    marginRight: string | undefined;
    zIndex: number | undefined;
} | undefined;
