/** Marks how near a layer is (0 = the head, positive = nearer), so a viewer can move layers apart. Off by default. */
export type Layer = (z: number, svg: string) => string;

export const layering = (on?: boolean): Layer => (z, svg) => (on && svg && z ? `<g data-z="${z}">${svg}</g>` : svg);
