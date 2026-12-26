const fs = require('fs');
const html = fs.readFileSync('app/src/main/assets/index.html', 'utf8');
const match = html.match(/const LEVEL_PATHS = (\[[\s\S]*?\]);\s*\n\s*function generateHamiltonPath/);
if (!match) throw new Error('LEVEL_PATHS not found');
const levels = JSON.parse(match[1]);
if (levels.length !== 5000) throw new Error(`Expected 5000 levels, got ${levels.length}`);
function dimensions(level) {
  if (level === 1) return [4, 4];
  if (level === 2) return [4, 5];
  if (level <= 5) return [5, 6];
  if (level <= 15) return [6, 8];
  if (level <= 40) return [7, 9];
  if (level % 97 === 0) return [8, 8];
  return [7, 10];
}
const signatures = new Set();
for (let i = 0; i < levels.length; i++) {
  const level = i + 1, [rows, cols] = dimensions(level), route = levels[i];
  if (route.length !== rows * cols) throw new Error(`Level ${level}: wrong tile count`);
  if (new Set(route).size !== route.length) throw new Error(`Level ${level}: repeated tile`);
  if (route.some(n => !Number.isInteger(n) || n < 0 || n >= rows * cols)) throw new Error(`Level ${level}: invalid tile index`);
  for (let j = 1; j < route.length; j++) {
    const a = route[j - 1], b = route[j];
    if (Math.abs(Math.floor(a / cols) - Math.floor(b / cols)) + Math.abs(a % cols - b % cols) !== 1)
      throw new Error(`Level ${level}: non-adjacent step ${j}`);
  }
  const signature = `${rows}x${cols}:${route.join(',')}`;
  if (signatures.has(signature)) throw new Error(`Level ${level}: duplicate layout`);
  signatures.add(signature);
}
console.log(`OK: ${levels.length} unique levels; every tile is visited once; every step is orthogonally adjacent; max 70 tiles.`);
