"use client";
import { createElement, useEffect, useRef } from "react";
import { mountChart } from "./index.js";

/** <Chart type="bar" data={{ Mon: 4, Tue: 7 }} />: the other props are the chart's options. */
export function Chart({ type = "bar", className, style, ...options }) {
  const box = useRef(null);
  const live = useRef(null);
  const given = useRef([]);

  useEffect(() => () => {
    live.current?.destroy();
    live.current = null;
  }, []);
  // after every render: the chart itself does nothing when the drawing has not changed
  useEffect(() => {
    // an option that is no longer passed goes back to its default
    const gone = Object.fromEntries(given.current.filter((key) => !(key in options)).map((key) => [key, undefined]));
    given.current = Object.keys(options);
    if (live.current) live.current.update({ ...gone, ...options }, type);
    else live.current = mountChart(box.current, type, options);
  });

  return createElement("div", { ref: box, className, style: { minHeight: options.height ?? 300, ...style } });
}
