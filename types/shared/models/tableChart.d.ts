// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmTable } from './ParacosmSlate';
export declare const chartTypes: readonly ["column", "bar", "line", "area", "pie", "doughnut"];
/** Chart visualization that a table or CSV preview can render. */
export type TableChartType = typeof chartTypes[number];
/** Presentation mode for the data table and its chart. */
export type TableView = 'table' | 'split' | 'split-right' | 'chart';
/** Display and data selection for a chart sourced from table rows. */
export interface TableChartSettings {
    /** Which views to show and how to arrange them. */
    view: TableView;
    /** Chart visualization to render. */
    type: TableChartType;
    /** Zero-based index of the column supplying chart labels. */
    labelColumn: number;
    /** Zero-based indices of the columns supplying numeric series. */
    valueColumns: number[];
    /** Whether the first row supplies column names. */
    header: boolean;
    /** Whether to stack series where the chart type supports it. */
    stacked: boolean;
    /** Whether to accept numeric prefixes and grouped thousands in cell text. */
    coerce: boolean;
}
export declare const tableChartRows: (table: ParacosmTable, hashtags?: string) => string[][];
export declare const chartNumber: (text: string, coerce?: boolean) => number | null;
export declare function tableChartSettings(rows: string[][], saved: Partial<TableChartSettings> | undefined, header?: boolean): TableChartSettings;
/** Interprets table rows as chart categories and numeric series. */
export declare function chartData(rows: string[][], settings: TableChartSettings): {
    /** Source column names in table order. */
    names: string[];
    /** Category labels read from the configured label column. */
    labels: string[];
    /** Numeric values by row and selected series, with null for missing or invalid values. */
    values: (number | null)[][];
    /** Number of nonempty source values the chart could not use. */
    invalid: number;
};
/** Keep selected data columns attached to their source as columns are edited. */
export declare const remapChartColumns: (settings: TableChartSettings, map: (index: number) => number | null) => TableChartSettings;
