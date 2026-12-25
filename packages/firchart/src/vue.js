import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { mountChart } from "./index.js";

/** <Chart type="bar" :data="rows" :options="{ x: 'month' }" @select="pick" /> */
export const Chart = defineComponent({
  name: "FirChart",
  props: {
    type: { type: String, default: "bar" },
    data: { type: [Array, Object], required: true },
    options: { type: Object, default: () => ({}) },
  },
  emits: ["select"],
  setup(props, { emit }) {
    const box = ref(null);
    let live;
    const all = () => ({ ...props.options, data: props.data, onSelect: (reading, point) => emit("select", reading, point) });

    onMounted(() => (live = mountChart(box.value, props.type, all())));
    // deep, so that pushing into a reactive list moves the chart too
    watch(() => [props.type, props.data, props.options], () => live?.set(all(), props.type), { deep: true, flush: "post" });
    onBeforeUnmount(() => live?.destroy());

    return () => h("div", { ref: box, style: { minHeight: `${props.options.height ?? 300}px` } });
  },
});
