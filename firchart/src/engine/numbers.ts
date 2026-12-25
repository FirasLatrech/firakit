/* Numbers as people write them. */
import type { ChartOptions } from "../types.js";

export interface Numbers {
  /** One value, exactly enough to read. */
  full: (value: number) => string;
  /** All the numbers of an axis, short when they are long: 20K, 40K. */
  axis: (values: number[]) => string[];
}

export function numbers({ format, prefix = "", suffix = "", locale = "en" }: ChartOptions): Numbers {
  const [plain, small] = [{ maximumFractionDigits: 2 }, { maximumSignificantDigits: 3 }].map((o) => new Intl.NumberFormat(locale, o));
  const short = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 2 });
  const wrap = (value: number, by: Intl.NumberFormat) => `${value < 0 ? "-" : ""}${prefix}${by.format(Math.abs(value))}${suffix}`;
  const full = format ? (value: number) => String(format(value)) : (value: number) => wrap(value, Math.abs(value) < 1 ? small : plain);
  const axis = (values: number[]) => {
    const long = values.map(full);
    if (format || !values.some((v) => Math.abs(v) >= 10000)) return long;
    const brief = values.map((v) => wrap(v, short));
    return new Set(brief).size === values.length ? brief : long; // 1,000,100 and 1,000,200 are not both "1M"
  };
  return { full, axis };
}
