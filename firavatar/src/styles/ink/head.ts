import { both, line, shape } from "./parts.js";

// Every head shares the crown (50,26), temples (29|71,47) and chin (50,80±2), so any hair fits any head.
export const HEADS: Record<string, string> = {
  oval: "M50 26C63 26 71 34 71 48C71 68 62 81 50 81C38 81 29 68 29 48C29 34 37 26 50 26Z",
  square: "M50 26C64 26 71 33 71 46L70 66C69 76 61 80 50 80C39 80 31 76 30 66L29 46C29 33 36 26 50 26Z",
  pointed: "M50 26C63 26 71 34 71 47C71 60 66 72 56 79C52 82 48 82 44 79C34 72 29 60 29 47C29 34 37 26 50 26Z",
  round: "M50 26C65 26 71 37 71 52C71 69 62 80 50 80C38 80 29 69 29 52C29 37 35 26 50 26Z",
  long: "M50 26C63 26 71 34 71 48L70 66C69 78 60 85 50 85C40 85 31 78 30 66L29 48C29 34 37 26 50 26Z",
  wide: "M50 26C64 26 71 35 71 48C71 55 75 61 72 68C68 77 60 80 50 80C40 80 32 77 28 68C25 61 29 55 29 48C29 35 36 26 50 26Z",
  diamond: "M50 26C61 26 69 33 71 46C73 58 68 66 60 75C54 82 46 82 40 75C32 66 27 58 29 46C31 33 39 26 50 26Z",
};

const EAR = shape("M31 50C22 46 21 62 31 62Z") + line("M27 53q3 1 3 5", 1.4);

export const ears = () => both(EAR);
export const head = (name: string) => shape(HEADS[name] ?? HEADS.oval);
