// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent, ParacosmFormField, ParacosmFormGroupBlock, ParacosmTextFormField } from './ParacosmSlate';
import type { FilterPage } from './filterBlock';
import { type ScriptPageSource } from './scriptPage';
export type EvaluatedFormField = FormFormulaResult & {
    value?: unknown;
};
/** Display result of evaluating a calculated form field. */
export interface FormFormulaResult {
    /** Text shown in the form field. */
    text: string;
    /** Error message when calculation fails. */
    error?: string;
}
/** Field data exposed to the form formula evaluator. */
export interface FormFormulaInput {
    /** Field label used to resolve references in calculations. */
    label: string;
    /** Manually saved value of the field. */
    value: ParacosmFormField['value'];
    /** JavaScript source to evaluate for a calculated field. */
    formula?: string;
    /** Whether the value is hidden from the current viewer. */
    hidden?: boolean;
}
export declare const isTextFormField: (node: unknown) => node is ParacosmTextFormField;
export declare const isCalculatedFormField: (node: unknown) => node is ParacosmTextFormField & {
    /** JavaScript expression used to calculate the field. */
    formula: string;
};
export declare const loadFormFormulaEngine: () => Promise<void>;
export declare const formFormulaEngineReady: () => boolean;
export declare const evaluateFormGroupQuery: (input: FormFormulaInput[], query: string, indices: readonly number[], page: FilterPage) => unknown;
export declare const concealedFormNode: (node: ParacosmDescendent) => boolean;
export declare function formScope(nodes: ParacosmDescendent[], project?: (field: ParacosmFormField) => ParacosmFormField, hidden?: boolean): {
    fields: ParacosmFormField[];
    input: FormFormulaInput[];
    groups: {
        node: ParacosmFormGroupBlock;
        hidden: boolean;
    }[];
};
export declare function evaluateFormScope({ fields, input }: ReturnType<typeof formScope>, page: () => FilterPage): Map<ParacosmFormField, EvaluatedFormField>;
/** Rendering and derived page views reuse the same values for this snapshot. */
export declare function pageFormScope(nodes: ParacosmDescendent[], source?: ScriptPageSource): {
    data: {
        fields: ParacosmFormField[];
        input: FormFormulaInput[];
        groups: {
            node: ParacosmFormGroupBlock;
            hidden: boolean;
        }[];
    };
    page: () => FilterPage;
    calculations: Map<ParacosmFormField, EvaluatedFormField>;
};
export declare function formFormulaResults(nodes: ParacosmDescendent[], source?: ScriptPageSource): Map<ParacosmFormField, FormFormulaResult>;
export declare const containsFormFormulas: (nodes: ParacosmDescendent[]) => boolean;
/** A disposable projection for search, attributes and exports. Preserve authored values and source. */
export declare function materializeFormFormulas(nodes: ParacosmDescendent[], results?: Map<ParacosmFormField, FormFormulaResult>): ParacosmDescendent[];
export declare const materializePageFormFields: (page: ScriptPageSource & {
    content: ParacosmDescendent[];
}) => ParacosmDescendent[];
