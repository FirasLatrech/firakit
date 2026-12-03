import type { IconName } from "./names.js";
export type { IconName } from "./names.js";

export interface SvgOptions {
  /** Pixel size of the square icon. Default 24. */
  size?: number;
  /** Any CSS colour. Default "currentColor". */
  color?: string;
  /** Strength of the body, 0 to 1. Default 0.4. */
  tone?: number;
}
export declare function iconSvg(name: IconName | (string & {}), options?: SvgOptions): string;
export declare function hasIcon(name: string): name is IconName;
export declare const iconNames: IconName[];
export declare const categoryNames: string[];
export declare function categoryOf(name: string): string;
export declare function componentName(name: string): string;
export declare function searchIcons(query?: string, options?: { category?: string; limit?: number }): IconName[];
