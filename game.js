const parts = await Promise.all([0, 1, 2, 3].map(async (i) => {
  const response = await fetch(new URL(`g${i}.txt?v=4`, import.meta.url));
  if (!response.ok) throw new Error(`missing g${i}.txt`);
  return response.text();
}));
let code = parts.join("");
code = code.replace('from"three"', 'from"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js"');
await import(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
