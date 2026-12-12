// Generated from Paracosm public models. Do not edit by hand.
import type { ParacosmDescendent, ParacosmRecipeBlock, ParacosmRecipeInput } from './ParacosmSlate';
export declare const recipeUnitGroups: readonly [{
    readonly label: "Count";
    readonly units: readonly [readonly ["units", "Units", "units"]];
}, {
    readonly label: "Weight · US customary";
    readonly units: readonly [readonly ["ozf", "Ounce-force (ozf)", "ozf"], readonly ["lbf", "Pound-force (lbf)", "lbf"]];
}, {
    readonly label: "Weight · Metric";
    readonly units: readonly [readonly ["N", "Newton (N)", "N"], readonly ["kN", "Kilonewton (kN)", "kN"]];
}, {
    readonly label: "Length · US customary";
    readonly units: readonly [readonly ["in", "Inch (in)", "in"], readonly ["ft", "Foot (ft)", "ft"], readonly ["yd", "Yard (yd)", "yd"], readonly ["mi", "Mile (mi)", "mi"]];
}, {
    readonly label: "Length · Metric";
    readonly units: readonly [readonly ["mm", "Millimeter (mm)", "mm"], readonly ["cm", "Centimeter (cm)", "cm"], readonly ["m", "Meter (m)", "m"], readonly ["km", "Kilometer (km)", "km"]];
}, {
    readonly label: "Mass · US customary";
    readonly units: readonly [readonly ["oz", "Ounce (oz)", "oz"], readonly ["lb", "Pound (lb)", "lb"], readonly ["short-ton", "US ton (short ton)", "short ton"]];
}, {
    readonly label: "Mass · Metric";
    readonly units: readonly [readonly ["mg", "Milligram (mg)", "mg"], readonly ["g", "Gram (g)", "g"], readonly ["kg", "Kilogram (kg)", "kg"], readonly ["t", "Metric tonne (t)", "t"]];
}, {
    readonly label: "Volume · US customary";
    readonly units: readonly [readonly ["tsp", "Teaspoon (tsp)", "tsp"], readonly ["tbsp", "Tablespoon (tbsp)", "tbsp"], readonly ["fl-oz", "Fluid ounce (fl oz)", "fl oz"], readonly ["cup", "Cup (US)", "cup"], readonly ["pt", "Liquid pint (pt)", "pt"], readonly ["qt", "Liquid quart (qt)", "qt"], readonly ["gal", "Liquid gallon (gal)", "gal"], readonly ["in3", "Cubic inch (in³)", "in³"], readonly ["ft3", "Cubic foot (ft³)", "ft³"]];
}, {
    readonly label: "Volume · Metric";
    readonly units: readonly [readonly ["mL", "Milliliter (mL)", "mL"], readonly ["L", "Liter (L)", "L"], readonly ["m3", "Cubic meter (m³)", "m³"]];
}, {
    readonly label: "Temperature";
    readonly units: readonly [readonly ["C", "Celsius (°C)", "°C"], readonly ["F", "Fahrenheit (°F)", "°F"], readonly ["K", "Kelvin (K)", "K"]];
}];
type UnitDefinition = (typeof recipeUnitGroups)[number]['units'][number];
export type RecipeUnit = UnitDefinition[0];
export type RecipeItem = {
    id: string;
    name: ParacosmDescendent[];
    quantity: number;
    unit: RecipeUnit;
};
type RecipeMeasurement = Pick<RecipeItem, 'quantity' | 'unit'>;
/** Older recipes store a plain string. New edits save a full Slate document. */
export type RecipeStep = {
    id: string;
    name?: string;
    instructions: string | ParacosmDescendent[];
};
export declare const recipeInstructions: (instructions: RecipeStep["instructions"]) => ParacosmDescendent[];
export declare const createRecipeBlock: () => ParacosmRecipeBlock;
export declare const isRecipeTemperature: (unit: RecipeUnit) => unit is "C" | "F" | "K";
export declare const scaleRecipeQuantity: (item: RecipeMeasurement, scale: number) => number;
export declare function formatRecipeQuantity(item: RecipeMeasurement, scale?: number, locale?: string): string;
export declare const validRecipeQuantity: (quantity: number, unit: RecipeUnit) => boolean;
export declare const validRecipeInput: (node: ParacosmRecipeInput) => boolean;
export declare function validRecipe(node: ParacosmRecipeBlock): boolean;
/** The run uses the same numeric values in the overview, individual steps, and results. */
export declare function validRecipeScale(recipe: ParacosmRecipeBlock, scale: number): boolean;
export declare const recipeInputLabel: (item: RecipeItem) => string;
export declare function recipeInputText(node: ParacosmRecipeInput, input?: RecipeItem, scale?: number, locale?: string): string;
/** Flatten a Recipe into ordinary rich content for copy and human-readable exports. */
export declare function recipeContent(recipe: ParacosmRecipeBlock): ParacosmDescendent[];
export {};
