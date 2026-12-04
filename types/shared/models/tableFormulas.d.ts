// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent, ParacosmTable } from './ParacosmSlate';
import type { PageModel } from './PageModel';
import { type ScriptPageSource } from './scriptPage';
/** Display value or evaluation error for a table cell. */
export interface TableCellResult {
    /** Text displayed in the cell or consumed by a chart. */
    text: string;
    /** Message describing a formula evaluation failure. */
    error?: string;
}
/** Cell data passed to the table formula evaluator. */
export interface TableFormulaInput {
    /** Plain cell text, or null when the cell has no literal text input. */
    text: string | null;
    /** JavaScript source to evaluate for the cell. */
    formula?: string;
}
/** Serialize formula inputs once per document snapshot so unchanged values can reuse table results. */
export declare function tableFormulaPageData(content: ParacosmDescendent[], source?: ScriptPageSource): string;
/** Load the interpreter only for documents containing formulas. No host JS is evaluated. */
export declare const loadTableFormulaEngine: () => Promise<void>;
export declare const hasTableFormulas: (table: ParacosmTable) => boolean;
export declare function tableCellResults(table: ParacosmTable, page?: string): TableCellResult[][];
/** Disposable export projection: native documents retain source, never cached results. */
export declare function materializeTableFormulas(nodes: ParacosmDescendent[], page?: string): ParacosmDescendent[];
export declare const containsTableFormulas: (nodes: ParacosmDescendent[]) => boolean;
/** Resolve displayed values using the source page before replacing any formulas with their results. */
export declare function materializePageFormulas(page: Pick<PageModel, 'content' | '_computed'> & ScriptPageSource): ParacosmDescendent[];
