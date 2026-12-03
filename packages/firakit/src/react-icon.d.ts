import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref" | "children" | "dangerouslySetInnerHTML"> {
  /** Width and height. Default 24. */
  size?: number | string;
  /** Any CSS colour. By default the icon follows the text colour. */
  color?: string;
  /** Strength of the body, 0 to 1. Default 0.4. */
  tone?: number;
  /** An accessible name; without one the icon is hidden from screen readers. */
  title?: string;
}
export type FiraIcon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
export declare function createIcon(name: string, body: string): FiraIcon;
