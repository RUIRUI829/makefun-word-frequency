const fs = require('node:fs');
const [input = '/input', output = '/output'] = process.argv.slice(2);

function solve(text) {
  const counts = new Map();
  for (let i = 0; i < text.length;) {
    if (text.charCodeAt(i) <= 32) {
      i++;
      continue;
    }
    const start = i++;
    while (text.charCodeAt(i) > 32) i++;
    const word = text.slice(start, i);
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  // Keep only the best ten, ordered by frequency then ASCII spelling.
  const top = [];
  counts.forEach((count, word) => {
    let pos = top.length;
    while (pos > 0) {
      const prev = top[pos - 1];
      if (prev.count > count || (prev.count === count && prev.word < word)) break;
      pos--;
    }
    if (pos === 10) return;
    top.splice(pos, 0, {word, count});
    if (top.length > 10) top.pop();
  });
  return top.map(({word, count}) => word + ' ' + count + '\n').join('');
}

for (const file of fs.readdirSync(input)) {
  if (!file.endsWith('.in')) continue;
  const text = fs.readFileSync(input + '/' + file, 'latin1');
  fs.writeFileSync(output + '/' + file.slice(0, -3) + '.out', solve(text));
}
