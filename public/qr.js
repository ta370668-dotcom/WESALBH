// QR Code Model 2, version 1-L, for the eight-digit WESAL identifier.
export function qrSVG(value) {
  const bytes = [...new TextEncoder().encode(value)];
  if (bytes.length > 17) return '';
  const bits = [];
  const put = (n, count) => { for (let i = count - 1; i >= 0; i--) bits.push((n >>> i) & 1); };
  put(4, 4); put(bytes.length, 8); bytes.forEach(b => put(b, 8));
  put(0, Math.min(4, 152 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a,b) => a * 2 + b, 0));
  for (let i = 0; data.length < 19; i++) data.push(i % 2 ? 0x11 : 0xec);
  function mul(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; }
    return z;
  }
  const divisor = Array(7).fill(0); divisor[6] = 1;
  let root = 1;
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      divisor[j] = mul(divisor[j], root);
      if (j + 1 < 7) divisor[j] ^= divisor[j + 1];
    }
    root = mul(root, 2);
  }
  const rem = Array(7).fill(0);
  for (const b of data) {
    const factor = b ^ rem.shift(); rem.push(0);
    for (let i = 0; i < 7; i++) rem[i] ^= mul(divisor[i], factor);
  }
  const payload = [];
  for (const b of [...data, ...rem]) for (let i = 7; i >= 0; i--) payload.push((b >>> i) & 1);
  const size = 21, grid = Array.from({length:size}, () => Array(size).fill(null));
  const set = (x,y,v) => { if (x >= 0 && y >= 0 && x < size && y < size) grid[y][x] = !!v; };
  for (let i = 0; i < size; i++) { set(6,i,i % 2 === 0); set(i,6,i % 2 === 0); }
  for (const [cx,cy] of [[3,3],[17,3],[3,17]]) {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const d = Math.max(Math.abs(dx),Math.abs(dy)); set(cx+dx,cy+dy,d !== 2 && d !== 4);
    }
  }
  const format = 0x77c4, bit = i => (format >>> i) & 1;
  for (let i = 0; i <= 5; i++) set(8,i,bit(i));
  set(8,7,bit(6)); set(8,8,bit(7)); set(7,8,bit(8));
  for (let i = 9; i < 15; i++) set(14-i,8,bit(i));
  for (let i = 0; i < 8; i++) set(size-1-i,8,bit(i));
  for (let i = 8; i < 15; i++) set(8,size-15+i,bit(i));
  set(8,size-8,true);
  let k = 0, upward = true;
  for (let right = size-1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let v = 0; v < size; v++) {
      const y = upward ? size-1-v : v;
      for (let j = 0; j < 2; j++) {
        const x = right-j;
        if (grid[y][x] === null) set(x,y,(payload[k++] || 0) ^ ((x+y) % 2 === 0));
      }
    }
    upward = !upward;
  }
  let d = '';
  grid.forEach((row,y) => row.forEach((v,x) => { if (v) d += `M${x+4} ${y+4}h1v1h-1z`; }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" width="174" height="174" role="img" aria-label="رمز QR لرقم وِصال" style="display:block;margin:auto;background:white;border-radius:12px;shape-rendering:crispEdges"><path d="${d}" fill="#101613"/></svg>`;
}
