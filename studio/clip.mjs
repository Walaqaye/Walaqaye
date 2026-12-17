// Use your own clip in renders instead of the drawn footage.
//   npm run clip -- path/to/video.mp4     extract it into studio/clip/
//   npm run clip -- --remove              go back to the drawn footage
// The clip plays from its start in every effect and loops if it's shorter
// than the effect. Its sound isn't used: the effects are silent.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "clip");
const FPS = 30, MAX_SECONDS = 8; // the longest effect is 8 s
const arg = process.argv[2];

if (!arg) {
  console.error("Usage: npm run clip -- <video file>   or   npm run clip -- --remove");
  process.exit(1);
}
if (arg === "--remove") {
  rmSync(out, { recursive: true, force: true });
  console.log("Removed the clip. Renders use the drawn footage again.");
  process.exit(0);
}

// npm runs scripts from the repo root; resolve the path from where you typed it.
const input = resolve(process.env.INIT_CWD || process.cwd(), arg);
if (!existsSync(input)) {
  console.error(`No such file: ${input}`);
  process.exit(1);
}
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
try {
  execFileSync("ffmpeg", [
    "-v", "error", "-i", input, "-t", String(MAX_SECONDS), "-an",
    // Fill 1080x1920 and center-crop the rest, as the viewer does with a clip.
    "-vf", `fps=${FPS},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920`,
    "-q:v", "3", join(out, "%04d.jpg"),
  ], { stdio: "inherit" });
} catch {
  rmSync(out, { recursive: true, force: true });
  console.error("ffmpeg couldn't read that file. Is it a video, and is ffmpeg installed?");
  process.exit(1);
}

const frames = readdirSync(out).filter((f) => f.endsWith(".jpg")).sort();
if (!frames.length) {
  rmSync(out, { recursive: true, force: true });
  console.error("The clip has no video frames.");
  process.exit(1);
}
const [width, height] = execFileSync("ffprobe", [
  "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
  "-of", "csv=p=0", join(out, frames[0]),
]).toString().trim().split(",").map(Number);
writeFileSync(join(out, "manifest.json"), JSON.stringify({ fps: FPS, width, height, frames: frames.map((f) => `clip/${f}`) }));
console.log(`Extracted ${frames.length} frames (${(frames.length / FPS).toFixed(1)} s, ${width}x${height}). Now run: npm run render`);
