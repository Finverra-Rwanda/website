// Regenerates src/lib/africa.json: the Africa shards traced from the logo file. Run: node scripts/trace-logo.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const { data, info } = await sharp("public/logo-finverra.png").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const AFRICA_RIGHT = Math.round(W * 0.393); // the wordmark starts to the right of this
const solid = (x, y) => x >= 0 && y >= 0 && x < AFRICA_RIGHT && y < H && data[(y * W + x) * 4 + 3] > 120;
const seen = new Uint8Array(W * H);
const shards = [];

for (let y = 0; y < H; y++)
  for (let x = 0; x < AFRICA_RIGHT; x++) {
    if (!solid(x, y) || seen[y * W + x]) continue;
    const stack = [[x, y]], px = [];
    seen[y * W + x] = 1;
    while (stack.length) {
      const [cx, cy] = stack.pop();
      px.push([cx, cy]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (solid(nx, ny) && !seen[ny * W + nx]) { seen[ny * W + nx] = 1; stack.push([nx, ny]); }
      }
    }
    if (px.length < 40) continue;
    const yellow = px.filter(([a, b]) => data[(b * W + a) * 4 + 2] < 120).length > px.length / 2;
    // every shard is (near) convex, so a hull of its pixel corners is its outline
    const pts = px.flatMap(([a, b]) => [[a, b], [a + 1, b], [a, b + 1], [a + 1, b + 1]]).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = (list) => { const h = []; for (const p of list) { while (h.length > 1 && cross(h.at(-2), h.at(-1), p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
    let hull = [...half(pts), ...half([...pts].reverse())];
    // drop vertices that barely change the outline
    for (;;) {
      let worst = -1, min = 1.3;
      hull.forEach((p, i) => {
        const a = hull.at(i - 1), b = hull[(i + 1) % hull.length];
        const d = Math.abs(cross(a, b, p)) / Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (d < min) { min = d; worst = i; }
      });
      if (worst < 0 || hull.length <= 3) break;
      hull.splice(worst, 1);
    }
    shards.push({ yellow, area: px.length, points: hull });
  }

const all = shards.flatMap((s) => s.points);
const [minX, maxX] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
const [minY, maxY] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
const out = {
  width: maxX - minX,
  height: maxY - minY,
  shards: shards.map((s) => ({ yellow: s.yellow, points: s.points.map(([a, b]) => [a - minX, b - minY]) })),
};
writeFileSync("src/lib/africa.json", JSON.stringify(out));

const preview = `<svg xmlns="http://www.w3.org/2000/svg" width="${out.width * 3}" height="${out.height * 3}" viewBox="0 0 ${out.width} ${out.height}"><rect width="100%" height="100%" fill="#023341"/>${out.shards.map((s, i) => `<polygon fill="${s.yellow ? "#ffec00" : "#fff"}" points="${s.points.join(" ")}"/><text x="${s.points.reduce((a, p) => a + p[0], 0) / s.points.length - 3}" y="${s.points.reduce((a, p) => a + p[1], 0) / s.points.length + 3}" font-size="9" fill="red">${i}</text>`).join("")}</svg>`;
if (process.argv[2]) await sharp(Buffer.from(preview)).png().toFile(process.argv[2]);
console.log(out.shards.length, "shards;", out.shards.filter((s) => s.yellow).length, "yellow;", `${out.width}x${out.height}`);
