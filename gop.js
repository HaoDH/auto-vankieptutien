// Gộp các file "Xuất dữ liệu học" vào chung.json rồi nhúng vào main.js: node gop.js a.json b.json
// Chỉ giữ con số và mã băm: không chép lời văn sự kiện, mô tả nhân vật hay tên lựa chọn của game.
const fs = require('fs'), path = require('path');
function gop(cu, cac) {
  const mau = [...(cu.mau || [])], so = [...(cu.so || [])], dem = structuredClone(cu.dem || {}), viec = structuredClone(cu.viec || {});
  for (const d of cac) {
    // file xuất lại từ cùng một máy đã gồm cả dữ liệu cũ: thay chứ không cộng, kẻo đếm hai lần
    const co = new Set((d.mau || []).map((m) => JSON.stringify([m[0], m[1], m[2]])));
    const cungMay = (cu.mau || []).length > 0 && cu.mau.filter((m) => co.has(JSON.stringify(m))).length >= cu.mau.length * 0.5;
    if (cungMay) {
      so.length = 0;
      for (const [k, o] of Object.entries(d.viec || {})) if (viec[k] && o.n >= viec[k].n * 0.9) delete viec[k];
      for (const q of d.quyet || []) delete dem[q.kh];
    }
    for (const m of d.mau || []) {
      if (Array.isArray(m) && Array.isArray(m[0]) && m[0].every((x) => x.length === 2 && x.every(Number.isFinite))) mau.push([m[0], [0, 1, 2].includes(m[1]) ? m[1] : 0, Number(m[2]) || 0]);
    }
    for (const [k, o] of Object.entries(d.viec || {})) {
      if (!(o.n > 0) || !Number.isFinite(o.d) || (cungMay && viec[k])) continue;
      const c = (viec[k] ||= { n: 0, d: 0 });
      c.d = Math.round((c.d * c.n + o.d * o.n) / (c.n + o.n) * 1000) / 1000; c.n += o.n;
    }
    for (const t of d.so?.trung || []) so.push(t ? 1 : 0);
    for (const q of d.quyet || []) {
      if (typeof q.kh !== 'string' || typeof q.ch !== 'string' || !/^\w{1,12}$/.test(q.kh + '') || !/^\w{1,12}$/.test(q.ch + '')) continue;
      (dem[q.kh] ||= {})[q.ch] = (dem[q.kh][q.ch] || 0) + 1;
    }
  }
  const thay = new Set();
  return { mau: mau.reverse().filter((m) => { const k = JSON.stringify(m); return !thay.has(k) && thay.add(k); }).reverse().slice(-400), so: so.slice(-50), dem, viec };
}
function nhung(chung) {
  const kn = Object.fromEntries(Object.entries(chung.dem).map(([k, v]) => [k, Object.entries(v).sort((a, b) => b[1] - a[1])[0][0]]));
  const p = path.join(__dirname, 'main.js'), s = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, s.replace(/\/\*CHUNG\*\/[\s\S]*?\/\*HET\*\//, () => '/*CHUNG*/' + JSON.stringify({ mau: chung.mau, so: chung.so, kn, viec: chung.viec }) + '/*HET*/'));
  return { mau: chung.mau.length, quyet: Object.keys(kn).length };
}
module.exports = { gop };
if (require.main === module) {
  const f = path.join(__dirname, 'chung.json');
  const cu = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  const moi = gop(cu, process.argv.slice(2).map((x) => JSON.parse(fs.readFileSync(x, 'utf8'))));
  fs.writeFileSync(f, JSON.stringify(moi));
  console.log('đã gộp', nhung(moi), '— nhớ tăng version rồi chạy build.sh');
}
