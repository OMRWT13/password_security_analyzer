const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/"
};

function secureRandom(max) {
  const array = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  do {
    window.crypto.getRandomValues(array);
  } while (array[0] >= limit);
  return array[0] % max;
}

export function generatePassword({ length = 16, upper = true, lower = true, numbers = true, symbols = true }) {
  const selected = [
    upper && SETS.upper,
    lower && SETS.lower,
    numbers && SETS.numbers,
    symbols && SETS.symbols
  ].filter(Boolean);

  if (!selected.length) throw new Error("Select at least one character type.");
  const finalLength = Math.max(8, Math.min(64, Number(length) || 16));
  const chars = selected.map(set => set[secureRandom(set.length)]);
  const pool = selected.join("");

  while (chars.length < finalLength) chars.push(pool[secureRandom(pool.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandom(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
