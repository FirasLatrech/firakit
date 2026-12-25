/*
 * A chart with no JavaScript to write:
 *   <script type="module" src="firchart/element.js"></script>
 *   <fir-chart type="bar" data="Mon: 4, Tue: 7, Wed: 5"></fir-chart>
 *   <fir-chart spec='{"type":"donut","data":{"Pro":46,"Team":28}}'></fir-chart>
 */
import { parseData } from "./data.js";
import { type LiveChart, type LiveOptions, mountChart, readSpec } from "./index.js";

if (typeof customElements !== "undefined" && !customElements.get("fir-chart")) {
  customElements.define("fir-chart", class extends HTMLElement {
    static observedAttributes = ["type", "data", "options", "spec"];
    #chart?: LiveChart;
    #queued = false;

    connectedCallback() {
      this.style.display ||= "block";
      this.#later();
    }
    disconnectedCallback() {
      this.#chart?.destroy();
      this.#chart = undefined;
    }
    attributeChangedCallback() {
      this.#later();
    }
    /** Several attributes set together draw once. */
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
        // one "spec" attribute holds the whole chart; otherwise type, data and options are written apart
        const spec = this.getAttribute("spec");
        const read = spec === null ? undefined : readSpec(spec);
        const options = (read?.options ?? { ...JSON.parse(this.getAttribute("options") || "{}"), data: parseData(this.getAttribute("data") ?? "") }) as LiveOptions;
        const type = read?.type ?? (this.getAttribute("type") || "bar");
        if (this.#chart) this.#chart.update(options, type);
        else this.#chart = mountChart(this, type, options);
      } catch (error) {
        this.#chart?.destroy();
        this.#chart = undefined;
        this.textContent = `fir-chart: ${(error as Error).message}`;
      }
    }
  });
}
