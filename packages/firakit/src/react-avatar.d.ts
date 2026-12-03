import type { ForwardRefExoticComponent, ImgHTMLAttributes, RefAttributes } from "react";

export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "ref"> {
  /** A user id, name or any string. The same seed gives the same face. */
  seed: string | number;
  /** The drawing style. Default "ink". */
  variant?: "ink" | "pop" | "candy" | "freckle" | (string & {});
  /** Pixel size. Default 64. */
  size?: number;
  /** A colour, or "none" for transparent (the default). */
  background?: string;
  /** Fix some parts instead of letting the seed choose them. */
  traits?: Record<string, string>;
}
export declare const Avatar: ForwardRefExoticComponent<AvatarProps & RefAttributes<HTMLImageElement>>;
