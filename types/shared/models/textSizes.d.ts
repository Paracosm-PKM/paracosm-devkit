// Generated from Paracosm public models. Do not edit by hand.
/** Relative font-size multipliers used by the editor. */
export declare const textSizeScales: {
    /** Twice the normal font size. */
    readonly huge: 2;
    /** One and a half times the normal font size. */
    readonly big: 1.5;
    /** Unscaled font size. */
    readonly normal: 1;
    /** 85% of the normal font size. */
    readonly small: 0.85;
    /** 70% of the normal font size. */
    readonly tiny: 0.7;
};
/** Named relative font size supported by the editor. */
export type TextSize = keyof typeof textSizeScales;
