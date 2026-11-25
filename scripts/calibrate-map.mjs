import { readFileSync } from "node:fs";
import { calibratePoster } from "../src/map/calibration.ts";

if (!process.argv[2]) throw new Error("Informe o caminho do JSON local de calibração.");
const { training, validation, references } = calibratePoster(JSON.parse(readFileSync(process.argv[2], "utf8")));
console.log(JSON.stringify({ training, validation, references }, null, 2));
