const fs = require("fs");

const data = JSON.parse(fs.readFileSync("skills.json", "utf8"));
const [, , skill, inc] = process.argv;
const step = Number(inc || 1);

if (!Number.isFinite(step)) {
  console.error("Ungültiger Wert");
  process.exit(1);
}

if (skill) {
  for (const group of Object.values(data)) {
    if (Object.hasOwn(group, skill)) {
      group[skill] = Math.min(100, Math.max(0, group[skill] + step));
    }
  }
}
fs.writeFileSync("skills.json", JSON.stringify(data, null, 2) + "\n");

const BAR = 30;
const lines = [];
for (const [group, skills] of Object.entries(data)) {
  lines.push(`== ${group} ==`);
  for (const [name, pct] of Object.entries(skills)) {
    const filled = Math.round((pct / 100) * BAR);
    lines.push(`${name.padEnd(12)} ${String(pct).padStart(3)}% [${"#".repeat(filled)}${".".repeat(BAR - filled)}]`);
  }
  lines.push("");
}

fs.writeFileSync("FORTSCHRITT.md", "```\n" + lines.join("\n") + "```\n");
console.log(lines.join("\n"));
