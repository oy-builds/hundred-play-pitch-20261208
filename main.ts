import * as fs from "node:fs";
import * as path from "node:path";

// Final pitch: a lantern thief who borrows minutes from tomorrow —
// every theft lights tonight but rewrites, darkens and speeds up the next run.
const lines = [
  "Name: Lantern Thief of Borrowed Tomorrows",
  "Hook: You steal minutes from tomorrow to keep tonight's maze lit, but every borrowed minute is a debt your own shadow collects.",
  "Core loop: In 30 seconds you sprint a tiny top-down maze, snatch three oil flasks, choose which door to borrow 60 seconds from, and slip out before your shadow reaches the exit.",
  "Why replay: The door you robbed rewrites the next run's layout, oil spots and shadow speed, and 40 shuffled room tiles plus a daily seed mean chasing a three-night streak never repeats a route.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
