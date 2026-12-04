// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmColumns } from './ParacosmSlate';
export type ColumnMode = 'finite-no-flow' | 'finite-flow' | 'infinite';
export declare const columnMode: (mode: unknown) => ColumnMode;
export declare const MIN_COLUMN_HEIGHT = 120;
export declare const MAX_COLUMN_HEIGHT = 1200;
export declare const MIN_COLUMN_WIDTH = 12;
export declare const columnHeight: (height: number) => number;
export declare const columnWidths: (block: Pick<ParacosmColumns, "widths" | "children">) => number[];
