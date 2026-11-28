// 分享字串的編碼、解碼，格式和 sgroster/sharecode.py 一樣。
//   武將戰法：'SG1'  + base64url(deflate-raw(raw))；'SG2' 多了匯出時的編隊
//   配隊：    'SGT1' + base64url(deflate-raw(raw))（第 2 版多了陣型）
// 錯誤用代碼（TRUNCATED、NOT_ROSTER、NOT_TEAMS、BAD_VERSION），由頁面翻成各語系
(function () {
  function b64urlToBytes(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function bytesToB64url(b) {
    let s = '';
    for (const c of b) s += String.fromCharCode(c);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  async function pipe(bytes, stream) {
    const r = new Blob([bytes]).stream().pipeThrough(stream);
    return new Uint8Array(await new Response(r).arrayBuffer());
  }
  const inflate = (b) => pipe(b, new DecompressionStream('deflate-raw'));
  const deflate = (b) => pipe(b, new CompressionStream('deflate-raw'));

  class Reader {
    constructor(b) { this.b = b; this.p = 0; }
    u8() { if (this.p >= this.b.length) throw new Error('TRUNCATED'); return this.b[this.p++]; }
    varint() { let v = 0, s = 0, c; do { c = this.u8(); v += (c & 0x7f) * 2 ** s; s += 7; } while (c & 0x80); return v; }
    str() { const n = this.varint(); const s = new TextDecoder().decode(this.b.slice(this.p, this.p + n)); this.p += n; return s; }
  }
  class Writer {
    constructor() { this.a = []; }
    u8(v) { this.a.push(v & 0xff); }
    varint(n) { do { let b = n % 128; n = Math.floor(n / 128); this.u8(b | (n ? 0x80 : 0)); } while (n); }
    str(s) { const b = new TextEncoder().encode(s || ''); this.varint(b.length); for (const c of b) this.u8(c); }
    bytes() { return new Uint8Array(this.a); }
  }

  function unpackItems(r) {
    const n = r.varint(), items = [];
    let prev = 0;
    for (let i = 0; i < n; i++) {
      prev += r.varint();
      items.push({ id: prev, level: r.u8(), stars: r.u8() });
    }
    return items;
  }

  function readSlots(r) {
    const slots = [];
    for (let j = 0; j < 3; j++) {
      const hero = r.varint(), t1 = r.varint(), t2 = r.varint();
      slots.push({ hero, tactics: [t1, t2] });
    }
    return slots;
  }

  // SG2 的編隊：varint 隊數，每隊 u8 陣型、3 × (武將, 戰法1, 戰法2)
  async function decodeRoster(code) {
    code = code.trim();
    const m = /^SG([12])/.exec(code);
    if (!m) throw new Error('NOT_ROSTER');
    const r = new Reader(await inflate(b64urlToBytes(code.slice(3))));
    const ver = r.u8();
    if (ver !== +m[1]) throw new Error('BAD_VERSION');
    const season = r.u8();
    const heroes = unpackItems(r);
    const tactics = unpackItems(r);
    const out = { season, heroes, tactics };
    if (ver >= 2) {
      const n = r.varint();
      out.teams = [];
      for (let i = 0; i < n; i++) { const formation = r.u8(); out.teams.push({ name: '', formation, slots: readSlots(r) }); }
    }
    return out;
  }

  // 配隊：u8 版本、u8 賽季、str 標題、varint 隊數，每隊：str 隊名、（第 2 版）u8 陣型、3 × (varint 武將, varint 戰法1, varint 戰法2)，0 = 空
  async function encodeTeams(season, title, teams) {
    const w = new Writer();
    w.u8(2); w.u8(season); w.str(title);
    w.varint(teams.length);
    for (const t of teams) {
      w.str(t.name);
      w.u8(t.formation || 0);
      for (let i = 0; i < 3; i++) {
        const s = t.slots[i] || {};
        w.varint(s.hero || 0); w.varint((s.tactics || [])[0] || 0); w.varint((s.tactics || [])[1] || 0);
      }
    }
    return 'SGT1' + bytesToB64url(await deflate(w.bytes()));
  }

  async function decodeTeams(code) {
    code = code.trim();
    if (!code.startsWith('SGT1')) throw new Error('NOT_TEAMS');
    const r = new Reader(await inflate(b64urlToBytes(code.slice(4))));
    const ver = r.u8();
    if (ver !== 1 && ver !== 2) throw new Error('BAD_VERSION');
    const season = r.u8(), title = r.str(), n = r.varint(), teams = [];
    for (let i = 0; i < n; i++) {
      const name = r.str();
      const formation = ver >= 2 ? r.u8() : 0;
      teams.push({ name, formation, slots: readSlots(r) });
    }
    return { season, title, teams };
  }

  window.ShareCode = { decodeRoster, encodeTeams, decodeTeams };
})();
