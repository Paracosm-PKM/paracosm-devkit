// Generated from Paracosm public models. Do not edit by hand.
export type ScriptField = {
    label: string;
    value?: unknown;
    error?: string;
};
/** Share the interpreter module; each evalCode call gets a fresh isolated realm. */
export declare const loadJavascriptSandbox: () => Promise<import("quickjs-emscripten-core").QuickJSWASMModule>;
/** Run authored code in a fresh realm with bounded time, memory and stack. */
export declare function createJavascriptEvaluator(program: string, timeout?: number, memoryLimitBytes?: number): Promise<(...input: unknown[]) => unknown>;
