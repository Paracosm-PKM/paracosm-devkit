// Generated from Paracosm public models. Do not edit by hand.
import { type FormEntryKey } from './formFields';
import { type FormFormulaResult } from './formFormulas';
import type { ParacosmDescendent, ParacosmFormField, ParacosmFormGroupBlock } from './ParacosmSlate';
import type { ScriptField } from './javascriptSandbox';
import { type ScriptPageSource } from './scriptPage';
export declare const maxFormGroupCopies = 500;
export declare const isFormGroup: (node: ParacosmDescendent) => node is ParacosmFormGroupBlock;
export declare const validFormGroupLabel: (label: unknown) => label is string;
export type ProjectedFormField = {
    source: ParacosmFormField;
    field: ParacosmFormField;
    prefix: string;
    entryKey?: FormEntryKey;
    calculation?: FormFormulaResult;
};
type GroupInstance = {
    index: number;
    error?: string;
};
export type FormGroupProjection = {
    content: ParacosmDescendent[];
    fields: Map<ParacosmFormField, ProjectedFormField>;
    fieldValues: ScriptField[];
    roots: Map<ParacosmFormGroupBlock, ParacosmFormGroupBlock[]>;
    instances: Map<ParacosmFormGroupBlock, GroupInstance>;
};
/** Build the same instances for frozen rendering, hashtag lookup and export. */
export declare function projectFormGroups(content: ParacosmDescendent[], source?: ScriptPageSource): FormGroupProjection;
export declare function projectedFormAttributes({ field, prefix, calculation }: ProjectedFormField): string[];
/** A disposable content tree for text consumers, with calculated answers written into value. */
export declare function materializeFormDocument(content: ParacosmDescendent[], source?: ScriptPageSource): ParacosmDescendent[];
export {};
