const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(inputDir + "/" + name, "utf8");
let lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const answer = lines.map((line) => [...line].reverse().join("")).join("\n");
fs.writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), text === "" ? "" : answer + "\n");
