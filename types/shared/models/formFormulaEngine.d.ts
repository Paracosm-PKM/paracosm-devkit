// Generated from Paracosm public models. Do not edit by hand.
import type { EvaluatedFormField, FormFormulaInput } from './formFormulas';
import type { FilterPage } from './filterBlock';
export declare function createFormFormulaEngine(): Promise<((input: FormFormulaInput[], page: FilterPage) => EvaluatedFormField[]) & {
    count: (input: FormFormulaInput[], query: string, indices: readonly number[], page: FilterPage) => unknown;
}>;
