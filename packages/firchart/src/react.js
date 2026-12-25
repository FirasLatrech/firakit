"use client";
import { createElement, useEffect, useRef } from "react";
import { mountChart } from "./index.js";

/** <Chart type="bar" data={{ Mon: 4, Tue: 7 }} />: the other props are the chart's options. */
export function Chart({ type = "bar", className, style, ...options }) {
  const box = useRef(null);
  const live = useRef(null);

  useEffect(() => () => {
    live.current?.destroy();
    live.current = null;
  }, []);
  // after every render: the chart itself does nothing when the drawing has not changed
  useEffect(() => {
    if (live.current) live.current.set(options, type);
    else live.current = mountChart(box.current, type, options);
  });

  return createElement("div", { ref: box, className, style: { minHeight: options.height ?? 300, ...style } });
}
