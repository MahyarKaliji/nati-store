import { baseColors } from "@/app/_theme/ts/baseColors";
import { writeFileSync } from "node:fs";

const vars = Object.entries(baseColors)
  .map(([key, value]) => `  --color-${key}: ${value};`)
  .join("\n");

writeFileSync("app/theme.generated.css", `@theme {\n${vars}\n}\n`);
