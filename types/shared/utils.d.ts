// Generated from Paracosm public models. Do not edit by hand.
/**
 * @param {string} id
 * @description Create the app id using the name and author from package.json transformed to kebab case if the id is not provided.
 * @default 'com.{author}.{app}' - the author and app comes from package.json
 * @example
 * makeAppId('com.example.app')
 * // => 'com.example.app'
 */
export declare function makeAppId(id?: string): string;
/**
 *
 * @param {number} ms
 * @description Wait for a given number of milliseconds.
 * @example
 * await waitFor(1000) // Waits for 1 second
 */
export declare function waitFor(ms: number): Promise<unknown>;
/**
 * Optionalizes the specified type to T | undefined.
 */
export type Opt<T> = T | undefined;
/**
 * Nullable of type T. Prefer Opt<> over Nil<> when possible.
 */
export type Nil<T> = T | null;
