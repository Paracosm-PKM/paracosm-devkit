// Generated from Paracosm public models. Do not edit by hand.
/** Side of an editor pane where another pane can be placed. */
export type PaneEdge = 'left' | 'right' | 'top' | 'bottom';
/** Recursive layout tree of editor panes and divider splits. */
export type EditorLayout = {
    /** Identifies a leaf that hosts a set of tabs. */
    type: 'pane';
    /** Stable ID of the editor pane. */
    id: number;
} | {
    /** Identifies a divider splitting two layout branches. */
    type: 'split';
    /** Stable ID of the divider. */
    id: number;
    /** Axis along which the two children are laid out. */
    direction: 'horizontal' | 'vertical';
    /** Percentage of available space allotted to the first child. */
    ratio: number;
    /** Layout on the left or top of the divider. */
    first: EditorLayout;
    /** Layout on the right or bottom of the divider. */
    second: EditorLayout;
};
export declare const singlePane: () => EditorLayout;
export declare const paneIds: (layout: EditorLayout) => number[];
export declare const splitPane: (layout: EditorLayout, pane: number, newPane: number, edge: PaneEdge, splitId: number) => EditorLayout;
export declare const resizeSplit: (layout: EditorLayout, id: number, ratio: number) => EditorLayout;
/** Validate persisted trees before traversing them, including duplicate IDs and excessive nesting. */
export declare const readEditorLayout: (value: unknown) => EditorLayout | undefined;
/** Remove empty panes and repair selections after closing, moving, or losing access to notes. */
export declare const reconcilePanes: (layout: EditorLayout, tabIds: number[], sides: Record<number, number>, selections: Record<number, number>) => {
    /** Reconciled layout tree after pruning empty panes. */
    layout: EditorLayout;
    /** Mapping from tab IDs to the panes that contain them. */
    tabSides: Record<number, number>;
    /** Mapping from pane IDs to each pane's selected tab. */
    paneSelections: Record<number, number>;
};
/** Position and dimensions of a pane within the editor layout. */
export interface PaneRect {
    /** Horizontal offset from the layout's left edge, as a percentage. */
    left: number;
    /** Vertical offset from the layout's top edge, as a percentage. */
    top: number;
    /** Width as a percentage of the full layout. */
    width: number;
    /** Height as a percentage of the full layout. */
    height: number;
}
/** Computes the positions of panes and divider subtrees in the layout. */
export declare const editorLayoutRects: (layout: EditorLayout) => {
    /** Coordinates of each leaf pane, keyed by pane ID. */
    panes: Map<number, PaneRect>;
    /** Split nodes with the bounds of their subtrees. */
    splits: {
        /** Divider node in the layout tree. */
        node: Extract<EditorLayout, {
            /** Discriminant used to select divider nodes. */
            type: "split";
        }>;
        /** Position and dimensions occupied by the divider's subtree. */
        rect: PaneRect;
    }[];
};
