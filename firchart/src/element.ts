/*
 * A chart as an HTML element, which every framework can use:
 *   <script type="module" src="firchart/element.js"></script>
 *   <fir-chart type="bar" data="Mon: 4, Tue: 7, Wed: 5"></fir-chart>
 *   <fir-chart spec='{"type":"donut","data":{"Pro":46,"Team":28}}'></fir-chart>
 * The properties type, data, options and spec also take objects, and "fir-select" is sent on a click or Enter.
 */
import { parseData } from "./data.js";
import { type LiveChart, type LiveOptions, mountChart, readSpec } from "./index.js";
import type { ChartData, Reading } from "./types.js";

export interface FirChartElement extends HTMLElement {
  type: string;
  data: ChartData | string | null | undefined;
  options: Partial<LiveOptions> | string | null | undefined;
  spec: string | object | null | undefined;
}
export interface FirSelect {
  reading: Reading;
  point: number;
}
declare global {
  interface HTMLElementTagNameMap {
    "fir-chart": FirChartElement;
  }
  interface HTMLElementEventMap {
    "fir-select": CustomEvent<FirSelect>;
  }
}

const NAMES = ["type", "data", "options", "spec"] as const;
type Name = (typeof NAMES)[number];

if (typeof customElements !== "undefined" && !customElements.get("fir-chart")) {
  customElements.define("fir-chart", class extends HTMLElement {
    static observedAttributes = [...NAMES];
    #chart?: LiveChart;
    #queued = false;
    /** What was set as a property. An attribute written later takes its place. */
    #given: Partial<Record<Name, unknown>> = {};

    connectedCallback() {
      // a framework may have set properties before this element was defined: hand them to the setters
      const own = this as unknown as Record<Name, unknown>;
      for (const name of NAMES) {
        if (!Object.hasOwn(this, name)) continue;
        const value = own[name];
        delete (this as unknown as Partial<Record<Name, unknown>>)[name];
        own[name] = value;
      }
      this.style.display ||= "block";
      this.#later();
    }
    disconnectedCallback() {
      this.#chart?.destroy();
      this.#chart = undefined;
    }
    attributeChangedCallback(name: Name) {
      delete this.#given[name];
      this.#later();
    }

    get type() {
      return this.getAttribute("type") ?? "bar";
    }
    set type(value) {
      if (value) this.setAttribute("type", value);
      else this.removeAttribute("type");
    }
    get data() {
      return this.#read("data");
    }
    set data(value) {
      this.#keep("data", value);
    }
    get options() {
      return this.#read("options");
    }
    set options(value) {
      this.#keep("options", value);
    }
    get spec() {
      return this.#read("spec");
    }
    set spec(value) {
      this.#keep("spec", value);
    }

    #read(name: Name): any {
      return this.#given[name] ?? this.getAttribute(name);
    }
    #keep(name: Name, value: unknown) {
      this.#given[name] = value;
      this.#later();
    }
    /** Several changes made together draw once. */
    #later() {
      if (this.#queued) return;
      this.#queued = true;
      queueMicrotask(() => {
        this.#queued = false;
        if (this.isConnected) this.#draw();
      });
    }
    #draw() {
      try {
        // "spec" holds the whole chart; otherwise type, data and options are given apart
        const spec = this.#read("spec");
        const read = spec === null ? undefined : readSpec(spec);
        const [data, more] = [this.#read("data"), this.#read("options")];
        const written = typeof more === "string" ? JSON.parse(more || "{}") : more;
        const options = (read?.options ?? { ...written, data: typeof data === "string" ? parseData(data) : data ?? written?.data ?? [] }) as LiveOptions;
        const onSelect = (reading: Reading, point: number) => {
          options.onSelect?.(reading, point);
          this.dispatchEvent(new CustomEvent("fir-select", { detail: { reading, point }, bubbles: true, composed: true }));
        };
        const type = read?.type ?? this.type;
        if (this.#chart) this.#chart.set({ ...options, onSelect }, type);
        else this.#chart = mountChart(this, type, { ...options, onSelect });
      } catch (error) {
        this.#chart?.destroy();
        this.#chart = undefined;
        this.textContent = `fir-chart: ${(error as Error).message}`;
      }
    }
  });
}
