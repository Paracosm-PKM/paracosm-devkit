// Generated from Paracosm public models. Do not edit by hand.
import type { FormEntry, FormNumberLimits, FormSelectSource, FormTextLimits, ParacosmFormField, ParacosmFormSelect, ParacosmFormRadio, ParacosmFormTogglelist, ParacosmFormChecklist, FormCheckboxValue, FormOptionLayout } from './ParacosmSlate';
import type { PageSummary } from './StorageModel';
export declare const isFormField: (node: unknown) => node is ParacosmFormField;
export declare const inlineFormTypes: readonly ["inline-form-field", "inline-calendar", "inline-number", "inline-signature", "custom-inline-form"];
export declare const isInlineFormField: (node: unknown) => boolean;
export declare const isSignatureField: (field: ParacosmFormField) => field is import("./ParacosmSlate").ParacosmFormSignature | import("./ParacosmSlate").ParacosmInlineSignature;
export declare const isCalendarFormField: (node: unknown) => node is Extract<ParacosmFormField, {
    type: "form-date" | "inline-calendar";
}>;
export declare function formAttributeKey(label: string, prefix?: string): string;
/** Attributes share the hashtag index and are always derived from current form data. */
export declare function formAttribute(field: Pick<ParacosmFormField, 'label' | 'value'>, prefix?: string): string;
/** The generated label and value type, including the separator before the value. */
export declare const formAttributePrefix: (tag: string) => string | undefined;
export declare const isCheckboxValue: (value: unknown) => value is FormCheckboxValue;
export declare function nextCheckboxValue(value: FormCheckboxValue, direction?: 1 | -1): FormCheckboxValue;
export declare const checkboxStateLabel: (value: FormCheckboxValue) => "Checked" | "Unchecked" | "Error" | "Indeterminate";
/** A form field containing multiple independently selectable options. */
export type FormListField = ParacosmFormTogglelist | ParacosmFormChecklist;
export declare const isFormList: (field: ParacosmFormField) => field is FormListField;
/** Form field kind that opens a configuration dialog when inserted. */
export type ConfiguredFormType = 'form-select' | 'form-radio' | 'form-togglelist' | 'form-checklist' | 'form-date' | 'inline-calendar';
export declare const formFieldName: (type: ParacosmFormField["type"]) => string;
export declare function formAttributes(field: ParacosmFormField, prefix?: string): string[];
export declare function formFieldText(field: ParacosmFormField): string;
/** Preserve existing index bytes; group values additionally include their option labels. */
export declare function formFieldSearchText(field: ParacosmFormField): string;
export declare function validFormTextLimits({ minLength, maxLength }: FormTextLimits): boolean;
export declare function validFormText(value: string, { minLength, maxLength }: FormTextLimits): boolean;
export declare function formFieldMissing(field: ParacosmFormField, value?: string | number | boolean | Record<string, boolean> | Record<string, FormCheckboxValue>): boolean;
export declare function validFormNumberLimits({ digits, decimalPlaces, min, max }: FormNumberLimits): boolean;
export declare function formNumberText(value: number | ''): string;
export declare function validFormNumberText(text: string, { digits, decimalPlaces, min, max }: FormNumberLimits): boolean;
export declare const maxSignaturePoints = 10000;
export declare function validFormValue(field: ParacosmFormField): boolean;
export type FormEntryKey = `formEntry:${string}`;
export declare const formEntryKey: (indices: readonly number[]) => FormEntryKey;
export declare const formEntryKeys: (field: ParacosmFormField) => `formEntry:${string}`[];
/** Each entry is a separate Slate property so collaborative edits to different copies merge. */
export declare function readFormEntry(field: ParacosmFormField, key: FormEntryKey): ParacosmFormField;
export declare function formEntry(field: ParacosmFormField): FormEntry;
export declare function validFormEntries(field: ParacosmFormField): boolean;
export declare function isFormSelectSource(source: unknown): source is FormSelectSource;
export declare const manualSelectOptions: (text: string) => string[];
/** An option resolved for a choice-based form field. */
export type FormSelectOption = {
    /** Value written when this option is selected. */
    value: string;
    /** Display label presented to the user. */
    label: string;
    /** Source page ID for a hashtag-backed option. */
    pageId?: number;
};
/** Resolve choices from the caller's visible page snapshot, never a saved list of page names. */
export declare function formSelectOptions(field: ParacosmFormSelect | ParacosmFormRadio, pages: PageSummary[]): FormSelectOption[];
/** Settings edited by the form choice configuration dialog. */
export type FormSelectConfig = Pick<ParacosmFormSelect, 'label' | 'source' | 'allowOther' | 'required'> & FormTextLimits & {
    /** Direction in which option controls are arranged. */
    layout?: FormOptionLayout;
};
/** Applies the new label, source, and layout while retaining a compatible selection. */
export declare function formSelectConfigChanges(field: ParacosmFormSelect | ParacosmFormRadio, config: FormSelectConfig): FormSelectConfig & {
    /** Previous selected label when still compatible, or an empty string. */
    value: string;
    /** Previous selected page ID when still compatible, if present. */
    selectedPageId: number | undefined;
    otherSelected?: boolean;
};
