/* =====================================================================
   線上展覽核心（所有展區共用）
   負責：3D 場景、總覽與飛入、走動與碰撞、畫作與展品卡、小地圖。
   各展區「不需要」改這個檔案：展區內容寫在 zones/<展區>/zone.js，
   用 Exhibit.zone('zone-x', {...}) 註冊；展區放在哪裡寫在 layout.js。
   說明請看 README.md。
   ===================================================================== */
(function () {
'use strict';
const PI = Math.PI;
const SERIF = '"Noto Serif TC","Songti TC","PMingLiU",serif';
const SANS = '"Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif';
const defs = {};
const previews = location.protocol === 'file:' ? null : window.EXHIBIT_PREVIEWS;
const Exhibit = window.Exhibit = {
  SERIF, SANS,
  /** 註冊一個展區。id 要和 layout.js 裡的 id 一樣。 */
  zone(id, def) { defs[id] = def; },
  /** 取得圖片網址（打包成單一檔案時會換成內嵌圖片）。 */
  asset(p) { return window.EXHIBIT_ASSETS?.[p] || (previews?.[p] ? 'web/' + p + '.webp' : p); },
  showImage(el, path) {
    const url = Exhibit.asset(path);
    el.onerror = () => {
      el.onerror = null;
      if (previews?.[path]) el.src = previews[path];
    };
    el.src = url;
  },
  /** 在畫面上方顯示一行提示。 */
  toast(msg) { toast(msg); },
  start
};
const $ = s => document.querySelector(s);
const ease = t => t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
const wrap = a => ((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;
let toastT;
function toast(s) { const el = $('#toast'); el.textContent = s; el.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => el.style.opacity = 0, 2800); }
function fitFont(c, txt, weight, size, family, maxW) { let s = size; c.font = `${weight} ${s}px ${family}`; while (c.measureText(txt).width > maxW && s > 10) { s -= 2; c.font = `${weight} ${s}px ${family}`; } }
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function start() {
  function fail(error) {
    console.error(error);
    $('#lmsg').textContent = error.message || '展覽載入失敗，請重新整理。';
  }
  // 直接雙擊 index.html 時，跨檔案的 <img> 能顯示，但不能上傳到 WebGL。
  // 只在這種情況載入圖版；單檔版已內嵌，網站則直接讀取各張圖片。
  if (location.protocol === 'file:' && !window.EXHIBIT_ASSETS) {
    const data = document.createElement('script');
    const missing = () => fail(new Error('找不到離線圖版。請在專案資料夾執行 python build.py，再重新整理，或直接開啟打包好的「線上展覽.html」。'));
    data.src = 'dist/assets.js';
    data.onerror = missing;
    data.onload = () => window.EXHIBIT_ASSETS ? init().catch(fail) : missing();
    document.head.append(data);
    return;
  }
  return init().catch(fail);
}

async function init() {
  const LAYOUT = window.EXHIBIT_LAYOUT;
  if (!window.THREE) { $('#lmsg').textContent = '3D 函式庫載入失敗，請確認展覽檔案完整後重新整理。'; return; }
  if (!LAYOUT) { $('#lmsg').textContent = '找不到 layout.js。'; return; }
  document.title = '凝視、慾望與權力｜藝術史中的女性形象建構';
  const coversReady = window.prepareCovers();

  /* ---------- 基本場景 ---------- */
  let R;
  try { R = new THREE.WebGLRenderer({ antialias: true }); }
  catch { throw new Error('無法啟動 WebGL。請開啟瀏覽器的硬體加速並重新啟動瀏覽器。'); }
  R.outputEncoding = THREE.sRGBEncoding;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  $('#stage').appendChild(R.domElement);
  // 展館最遠的兩點相距不到 65 公尺。俯瞰和窄螢幕縮遠時也要保留原來的顏色。
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#15120f');
  const cam = new THREE.PerspectiveCamera(60, 1, .05, 1200);
  const ANISO = Math.min(4, R.capabilities.getMaxAnisotropy());
  let dirty = true;
  const invalidate = () => { dirty = true; };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .9, metalness: 0 }, o || {}));
  const goldM = M('#b8893a', { metalness: .65, roughness: .35 });
  function ctex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); draw(c, w, h); const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = ANISO; t.userData = { cv, c }; return t; }
  scene.add(new THREE.HemisphereLight(0xfff3e2, 0x3a3026, .55));
  const sun = new THREE.DirectionalLight(0xffffff, .32); sun.position.set(-10, 30, 12); scene.add(sun);

  const wood = ctex(1024, 1024, (x, S) => {
    let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; const pw = S / 8;
    for (let i = 0; i < 8; i++) {
      let y = -rnd() * S;
      while (y < S) {
        const len = S * (.35 + rnd() * .5); x.fillStyle = `hsl(${26 + rnd() * 6},${24 + rnd() * 10}%,${27 + rnd() * 9}%)`; x.fillRect(i * pw, y, pw, len);
        for (let k = 0; k < 7; k++) { const gx = i * pw + rnd() * pw; x.strokeStyle = `rgba(50,28,12,${.08 + rnd() * .12})`; x.lineWidth = 1 + rnd() * 1.5; x.beginPath(); x.moveTo(gx, y); x.bezierCurveTo(gx + rnd() * 10 - 5, y + len / 3, gx + rnd() * 10 - 5, y + len * 2 / 3, gx + rnd() * 6 - 3, y + len); x.stroke(); }
        x.fillStyle = 'rgba(20,10,4,.55)'; x.fillRect(i * pw, y, pw, 3); y += len;
      }
      x.fillStyle = 'rgba(20,10,4,.6)'; x.fillRect(i * pw, 0, 3, S);
    }
  });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  const wash = ctex(256, 256, (c, W) => { const g = c.createRadialGradient(W / 2, W * .42, 0, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(255,236,200,.55)'); g.addColorStop(.55, 'rgba(255,230,190,.22)'); g.addColorStop(1, 'rgba(255,230,190,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); });

  /* ---------- 展區資料 ---------- */
  const Z = LAYOUT.zones.map(z => {
    const def = defs[z.id]; const [w, d] = z.size;
    return { ...z, w, d, ox: z.origin[0], oz: z.origin[1], def, ready: !!def, group: new THREE.Group() };
  });
  const W2 = (z, x, zz) => V3(z.ox + x, 1.6, z.oz + zz);
  const blockers = [], floors = [], walls = [], clickables = [], portals = [], frameFns = [];
  const allArt = [];

  /* ---------- 共用：圓點、線段計算 ---------- */
  function segDist(px, pz, b) { const dx = b.x2 - b.x1, dz = b.z2 - b.z1, l = dx * dx + dz * dz || 1e-9; let t = ((px - b.x1) * dx + (pz - b.z1) * dz) / l; t = Math.max(0, Math.min(1, t)); const cx = b.x1 + dx * t, cz = b.z1 + dz * t; return { d: Math.hypot(px - cx, pz - cz), cx, cz }; }
  function cross(p, q, b) { const o = (ax, az, bx, bz, cx, cz) => Math.sign((bx - ax) * (cz - az) - (bz - az) * (cx - ax)); return o(p.x, p.z, q.x, q.z, b.x1, b.z1) !== o(p.x, p.z, q.x, q.z, b.x2, b.z2) && o(b.x1, b.z1, b.x2, b.z2, p.x, p.z) !== o(b.x1, b.z1, b.x2, b.z2, q.x, q.z); }
  const clear = (p, q) => blockers.every(b => !cross(p, q, b) && segDist(q.x, q.z, b).d >= .28);
  const lineClear = (p, q) => blockers.every(b => !cross(p, q, b));
  function pushOut(p) { for (let k = 0; k < 3; k++) for (const b of blockers) { const r = segDist(p.x, p.z, b); if (r.d < .5) { const nx = (p.x - r.cx) / (r.d || 1), nz = (p.z - r.cz) / (r.d || 1); p.x = r.cx + nx * .5; p.z = r.cz + nz * .5; } } return p; }

  /* ---------- 建造 ---------- */
  function addWall(z, x1, z1, x2, z2, o) {
    o = o || {}; const h = o.h ?? (z.def.height || 4.5), y0 = o.y0 || 0, t = o.t || .3;
    const len = Math.hypot(x2 - x1, z2 - z1);
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, h, t), o.color ? M(o.color) : z.wallM);
    m.position.set((x1 + x2) / 2, y0 + h / 2, (z1 + z2) / 2); m.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    if (o.backColor) {
      const materials = Array(6).fill(m.material);
      materials[4] = M(o.backColor);
      m.material = materials;
    }
    z.group.add(m); walls.push(m);
    // 鳥瞰時移除門楣，讓俯視圖與小地圖都能看出展區間的開口。
    if (y0 >= 3) frameFns.push(() => { m.visible = cam.position.y < y0 + h; });
    if (y0 < 1.8) blockers.push({ x1: x1 + z.ox, z1: z1 + z.oz, x2: x2 + z.ox, z2: z2 + z.oz });
  }
  function placeholder(z) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(z.w - .1, z.d - .1), M('#25211d')); f.rotation.x = -PI / 2; f.position.y = .005; z.group.add(f); z.floor = f;
    const hw = z.w / 2, hd = z.d / 2, lowM = M('#3d3730');
    [[-hw, -hd, hw, -hd], [hw, -hd, hw, hd], [hw, hd, -hw, hd], [-hw, hd, -hw, -hd]].forEach(([a, b, c, d]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(c - a, d - b), .9, .2), lowM); m.position.set((a + c) / 2, .45, (b + d) / 2); m.rotation.y = -Math.atan2(d - b, c - a); z.group.add(m);
      blockers.push({ x1: a + z.ox, z1: b + z.oz, x2: c + z.ox, z2: d + z.oz });
    });
  }
  function buildArt(z, a, i, im) {
    const ar = im.height / im.width; a.h = a.w * ar; a.cy = a.y3d || Math.max(1.7, a.h / 2 + .7);
    const F = { E: [1, 0, PI / 2], W: [-1, 0, -PI / 2], N: [0, -1, PI], S: [0, 1, 0] }[a.face || 'S'];
    const g = new THREE.Group();
    const tex = new THREE.Texture(im); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = ANISO; tex.needsUpdate = true;
    if (previews?.[a.img]) a.previewTexture = tex;
    g.add(new THREE.Mesh(new THREE.BoxGeometry(a.w + .22, a.h + .22, .08), goldM));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(a.w + .05, a.h + .05, .084), M('#231b12')));
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(a.w, a.h), new THREE.MeshStandardMaterial({ map: tex, roughness: .78, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .22 })); pic.position.z = .044; g.add(pic);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(a.w + 1.8, a.h + 2.4), new THREE.MeshBasicMaterial({ map: wash, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); glow.position.set(0, .3, -.03); g.add(glow);
    glow.raycast = () => {}; // 光暈的透明區域不能攔截地板和旁邊作品的點擊
    const pt = ctex(560, 320, (c, W, H) => {
      c.fillStyle = '#efe8da'; c.fillRect(0, 0, W, H); c.textBaseline = 'middle';
      if (a.tag) { c.fillStyle = a.color || '#8a7a62'; c.beginPath(); c.arc(44, 52, 11, 0, 7); c.fill(); c.fillStyle = '#6b5a44'; c.font = `500 26px ${SANS}`; c.fillText(a.tag, 66, 53); }
      c.fillStyle = '#1f1a14'; fitFont(c, a.title, 700, 48, SERIF, 480); c.fillText(a.title, 34, 122);
      c.font = `500 26px ${SANS}`; c.fillStyle = '#3d342a'; c.fillText([a.artist, a.artistEn].filter(Boolean).join('　'), 34, 180, 490); c.fillText(a.year?.split('，')[0] || '', 34, 222,490);
      c.fillStyle = '#8a7a62'; c.font = `400 22px ${SANS}`; c.fillText('點擊看介紹', 34, 282);
    });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(.56, .32), new THREE.MeshStandardMaterial({ map: pt, roughness: .8 })); pl.position.set(a.w / 2 + .5, 1.35 - a.cy, .01);
    if (z.id === 'zone-1' && a.id === 'first1') pl.position.set(0, -a.h / 2 - .37, .015);
    g.add(pl);
    g.position.set(a.pos[0], a.cy, a.pos[1]); g.rotation.y = F[2];
    g.userData = { kind: 'art', idx: allArt.length };
    z.group.add(g); clickables.push(g);
    a.n = V3(F[0], 0, F[1]); a.center = V3(a.pos[0] + z.ox, a.cy, a.pos[1] + z.oz); a.look = { E: PI / 2, W: -PI / 2, N: PI, S: 0 }[a.face || 'S']; a.zone = z; a.i = i;
    allArt.push(a);
  }
  function makeCtx(z) {
    return {
      THREE, scene, camera: cam, group: z.group, zone: z, renderer: R, SERIF, SANS,
      mat: M, gold: goldM, texture: ctex, invalidate,
      isActive: () => mode === 'inside' && cur === z,
      /** 牆上的文字牌：draw(ctx2d, 寬px, 高px)；pos 為展區內座標 [x,y,z]；rotY 0＝朝南(+z) */
      sign(w, h, draw, pos, rotY, o) { const t = ctex(Math.round(w * 300), Math.round(h * 300), draw); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .85, side: (o && o.doubleSide) ? THREE.DoubleSide : THREE.FrontSide, transparent: !!(o && o.transparent) })); m.position.set(pos[0], pos[1], pos[2]); m.rotation.y = rotY || 0; z.group.add(m); return m; },
      /** 讓物件可以點擊：opts = { onClick(), tip: '滑過時的文字' } */
      clickable(obj, opts) { obj.userData.kind = 'custom'; obj.userData.opts = opts; clickables.push(obj); },
      onFrame(fn) { frameFns.push(fn); },
      goView(name, done) { goView(z, name, done); },
      isAt(name, r) { const v = z.def.views[name]; return Math.hypot(V.pos.x - (z.ox + v.x), V.pos.z - (z.oz + v.z)) < (r || .6); },
      toast
    };
  }

  /* ---------- 視角狀態 ---------- */
  let mode = 'overview', cur = null, camTw = null, cardI = -1;
  const V = { pos: V3(0, 1.6, 0), yaw: 0, pitch: 0, fov: 60 };
  const dirOf = (y, p) => V3(-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  let bx0 = 1e9, bx1 = -1e9, bz0 = 1e9, bz1 = -1e9;
  Z.forEach(z => { bx0 = Math.min(bx0, z.ox - z.w / 2); bx1 = Math.max(bx1, z.ox + z.w / 2); bz0 = Math.min(bz0, z.oz - z.d / 2); bz1 = Math.max(bz1, z.oz + z.d / 2); });
  // 依展館長寬取景，為下方操作提示和窄螢幕的選區按鈕留白。
  const overviewRadius = Math.max((bx1 - bx0) * 1.2, (bz1 - bz0) * 1.4) + 6;
  const overviewWidth = (bx1 - bx0) * 1.5 + 6;
  const O = { t: V3((bx0 + bx1) / 2, 0, (bz0 + bz1) / 2), r: overviewRadius, theta: 0, phi: .24 };
  function ovPose() {
    const k = Math.max(innerWidth <= 760 ? 1.25 : 1, overviewWidth / (overviewRadius * cam.aspect));
    const r = O.r * k;
    return { pos: V3(O.t.x + r * Math.sin(O.phi) * Math.sin(O.theta), r * Math.cos(O.phi), O.t.z + r * Math.sin(O.phi) * Math.cos(O.theta)), tgt: O.t.clone() };
  }
  function applyOverview() { const p = ovPose(); cam.position.copy(p.pos); cam.lookAt(p.tgt); if (cam.fov !== 50) { cam.fov = 50; cam.updateProjectionMatrix(); } }
  function viewFov(fov = V.fov) {
    // 直式螢幕保留足夠的水平視角，避免裁掉畫框兩側。
    const width = Math.min(1, cam.aspect / .96);
    return Math.min(112, 360 / PI * Math.atan(Math.tan(fov * PI / 360) / width));
  }
  function applyView() {
    cam.position.copy(V.pos);
    cam.lookAt(V.pos.clone().add(dirOf(V.yaw, V.pitch)));
    const fov = viewFov();
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }
  const zoneAt = p => Z.find(z => z.ready && Math.abs(p.x - z.ox) <= z.w / 2 && Math.abs(p.z - z.oz) <= z.d / 2);

  function moveAlong(pts, toYaw, toPitch, done) {
    const segs = []; let Lh = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); segs.push(d); Lh += d; }
    const y0 = V.yaw, p0 = V.pitch, dy = toYaw == null ? 0 : wrap(toYaw - y0), dp = toPitch == null ? 0 : toPitch - p0;
    const dur = Math.min(3000, Math.max(550, 420 * Math.pow(Lh, .7) + Math.abs(dy) * 260));
    camTw = { t0: performance.now(), dur, done, fn: e => { let d = e * Lh, i = 0; while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; } const a = pts[i], b = pts[i + 1] || a, t = segs[i] ? Math.min(1, d / segs[i]) : 1; V.pos.x = a.x + (b.x - a.x) * t; V.pos.z = a.z + (b.z - a.z) * t; V.yaw = y0 + dy * e; V.pitch = p0 + dp * e; } };
  }
  function walkTo(x, zz, yaw, pitch, done) {
    const tg = pushOut(V3(x, 1.6, zz)), c = V.pos.clone();
    let pts = null;
    if (lineClear(c, tg)) pts = [c, tg];
    else { for (const p of portals) if (lineClear(c, p) && lineClear(p, tg)) { pts = [c, p, tg]; break; }
      if (!pts) for (const p of portals) for (const q of portals) if (p !== q && lineClear(c, p) && lineClear(p, q) && lineClear(q, tg)) { pts = [c, p, q, tg]; break; } }
    if (!pts) { if (yaw != null) moveAlong([c, c], yaw, pitch, done); else toast('這裡走不過去，請先走到門口'); return; }
    moveAlong(pts, yaw, pitch, done);
  }
  function goView(z, name, done) {
    const v = z.def.views[name];
    if (name === 'entrance' || motion.matches) {
      camTw = null;
      V.pos.copy(W2(z, v.x, v.z));
      V.yaw = v.yaw || 0; V.pitch = v.pitch || 0; V.fov = 60;
      invalidate();
      done?.();
      return;
    }
    walkTo(z.ox + v.x, z.oz + v.z, v.yaw, v.pitch || 0, done);
  }

  /* ---------- 介面 ---------- */
  const hint = $('#hint'), mapEl = $('#map'), me = $('#me');
  const route = Z.filter(z => z.ready);
  const neighbor = step => route[(route.indexOf(cur) + step + route.length) % route.length];
  function changeZone(step) {
    if (mode !== 'inside') return;
    enterZone(neighbor(step));
  }
  $('#prevZone').onclick = () => changeZone(-1);
  $('#nextZone').onclick = () => changeZone(1);
  $('#entrance').onclick = () => {
    if (mode !== 'inside') return;
    closePanels();
    ring.visible = false;
    tip.style.opacity = 0;
    goView(cur, cur.def.views.entrance ? 'entrance' : cur.def.start);
  };
  $('#zoneCatalog').onclick = () => openCatalog(cur);
  $('#zoneMap').onclick = showMap;
  function setZone(z) {
    if (z === cur) return; cur = z;
    if (z) {
      cover.hidden = true;
      if (cover.dataset.zone !== z.id) selectCover?.(z.id);
      loadZoneImages(z);
      if (location.hash !== '#' + z.id) history.replaceState(null, '', '#' + z.id);
    }
    invalidate();
    $('#prevZone').title = '前往' + neighbor(-1).name;
    $('#nextZone').title = '前往' + neighbor(1).name;
    drawMap();
  }
  function setUI() {
    const ins = mode === 'inside';
    $('#back').hidden = !ins; $('#views').hidden = !ins; mapEl.toggleAttribute('hidden', !ins); $('#zl').hidden = mode !== 'overview';
    const z = mode === 'overview' ? null : cur;
    $('#h1').textContent = z ? z.name : LAYOUT.title; $('#sub').textContent = z ? (z.def.sub || '') : (LAYOUT.subtitle || '');
    hint.textContent=ins?'拖曳環顧　·　點畫作細看　·　點地板移動':'拖曳旋轉展場　·　選擇展區進入';
    hint.hidden = mode === 'flying';
    if (!ins) closePanels();
  }
  function closePanels() { $('#card').hidden = true; document.querySelectorAll('.modal').forEach(m => m.hidden = true); }
  function drawMap() {
    const z = cur; if (!z) return; const hw = z.w / 2, hd = z.d / 2, d = z.def;
    mapEl.setAttribute('viewBox', `${-hw - 3.2} ${-hd - .8} ${z.w + 4} ${z.d + 1.6}`);
    const ws = (d.walls || []).filter(w => !(w[4] && (w[4].y0 > .5 || w[4].map === 'none')));
    $('#mapBase').innerHTML = `<rect class="fl" x="${-hw}" y="${-hd}" width="${z.w}" height="${z.d}"/>` +
      ws.map(w => `<path class="${w[4] && w[4].map === 'dash' ? 'p' : 'w'}" d="M${w[0]} ${w[1]}L${w[2]} ${w[3]}"/>`).join('') +
      (d.mapMarks || []).map(m => `<rect x="${m.x - m.w / 2}" y="${m.z - m.h / 2}" width="${m.w}" height="${m.h}" fill="${esc(m.color || '#f3d28c')}"/>`).join('') +
      allArt.filter(a => a.zone === z).map(a => { const h = a.w / 2, nx = a.pos[0] + a.n.x * .2, nz = a.pos[1] + a.n.z * .2, px = -a.n.z * h, pz = a.n.x * h; return `<path class="art" data-i="${allArt.indexOf(a)}" d="M${nx - px} ${nz - pz}L${nx + px} ${nz + pz}" stroke="${esc(a.color || '#c9a35c')}"><title>${esc(a.title)}</title></path>`; }).join('') +
      (d.mapLabels || []).map(l => `<text class="t" x="${l.x}" y="${l.z}" text-anchor="${l.anchor || 'middle'}">${esc(l.text)}</text>`).join('');
  }
  function showCard(i) {
    const a = allArt[i]; cardI = i;
    $('#wear').hidden = !a.costumeEra;
    Exhibit.showImage($('#ci'), a.img); $('#ci').alt = a.title;
    $('#ce').textContent = [a.zone.name, a.tag].filter(Boolean).join('・'); $('#ce').style.setProperty('--c', a.color || '#c9a35c');
    $('#look').textContent=a.question || questions[a.id] || ''; $('#look').hidden=!$('#look').textContent; $('.cb').scrollTop=0; $('#ct').textContent = a.title; $('#cen').textContent = a.titleEn || '';
    // 欄位名稱與組內簡報一致，各展區作品卡使用同一套順序。
    const rows = [['作者', [a.artist, a.artistEn && '（' + a.artistEn + '）'].filter(Boolean).join('')], ['年代', a.year], ['藝術時期', a.period], ['媒材', a.medium], ['尺寸', a.size], ['現藏地', a.location]].filter(r => r[1]);
    $('#cdl').innerHTML = rows.map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
    $('#cd').textContent = a.desc || '';
    if (a.source) {
      const link = document.createElement('a');
      link.href = a.source;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.color = 'inherit';
      link.textContent = '查看館藏資料 ↗';
      $('#cd').append(link);
    }
    const same = allArt.filter(b => b.zone === a.zone); $('#cn').textContent = (same.indexOf(a) + 1) + ' / ' + same.length;
    document.querySelectorAll('.modal').forEach(m => m.hidden = true); $('#card').hidden = false;$('.cb').scrollTop=0;$('#cx').focus({preventScroll:true});tip.style.opacity=0;
  }
  function focusArt(i) {
    const a = allArt[i];
    V.fov = 60;
    const d = Math.min(5, Math.max(2.3, Math.max(a.w, a.h) * .95 + .6)); const p = a.center.clone().addScaledVector(a.n, d);
    if(a.zone.id==='zone-1'||a.zone.id==='zone-3'){
      camTw=null;
      const distance=a.distance;
      V.pos.copy(a.center).addScaledVector(a.n,distance);
      V.pos.y=1.6; V.yaw=a.look; V.pitch=Math.atan2(a.cy-1.6,distance);
      showCard(i); return;
    }
    walkTo(p.x, p.z, a.look, Math.atan2(a.cy - 1.6, d) * .85); showCard(i);
  }
  function stepArt(k) { const a = allArt[cardI], same = allArt.filter(b => b.zone === a.zone); const n = same[(same.indexOf(a) + k + same.length) % same.length]; focusArt(allArt.indexOf(n)); }
  $('#cx').addEventListener('click', () => { $('#card').hidden = true; });
  $('#cp').addEventListener('click', () => stepArt(-1)); $('#cnx').addEventListener('click', () => stepArt(1));
  function enterZone(z, { zoomFrom, onArrival, work } = {}) {
    if (mode === 'flying') return;
    const required = work ? [work] : visibleAtEntry(z);
    if (required.some(a => a.previewTexture)) {
      stopNavigation();
      waiting = { zone: z, required, resume: () => enterZone(z, { zoomFrom, onArrival, work }) };
      waitDialog.showModal();
      loadZoneImages(z);
      checkEntry();
      return;
    }
    stopNavigation();
    closePanels();
    const s = z.def.views[z.def.start || Object.keys(z.def.views)[0]];
    V.pos.copy(W2(z, s.x, s.z)); V.yaw = s.yaw || 0; V.pitch = s.pitch || 0; V.fov = 60;
    setZone(z);
    if (!zoomFrom || motion.matches) {
      mode = 'inside';
      applyView();
      setUI();
      onArrival?.();
      return;
    }
    applyOverview();
    const from = cam.position.clone();
    const pitch = O.phi - PI / 2;
    const yaw = O.theta;
    const yawDelta = wrap(V.yaw - yaw);
    mode = 'flying'; setUI(); $('#home').hidden = true;
    // 地圖已顯示全館，直接從使用者目前的視角拉近。
    const hold = zoomFrom === 'cover' ? 420 : 0, zoom = 1450;
    camTw = { t0: null, dur: hold + zoom, fn(_, t) {
      const u = Math.max(0, (t * (hold + zoom) - hold) / zoom);
      const e = u * u * (3 - 2 * u);
      // 先看清完整平面，再靠近目標；最後一段才把視線由俯視轉到平視。
      const k = 1 - Math.pow(1 - e, 2);
      const turn = Math.max(0, (u - .36) / .64);
      const angle = turn * turn * (3 - 2 * turn);
      cam.position.lerpVectors(from, V.pos, k);
      cam.rotation.set(pitch + (V.pitch - pitch) * angle, yaw + yawDelta * angle, 0, 'YXZ');
      cam.fov = 50 + (viewFov() - 50) * e;
      cam.updateProjectionMatrix();
    }, done() {
      mode = 'inside'; setUI(); $('#home').hidden = false;
    } };
  }
  $('#back').onclick = showCover;
  function pickZone(z) { if (z.ready) enterZone(z, { zoomFrom: 'map' }); else toast([z.name,z.period,'籌備中'].filter(Boolean).join('　·　')); }
  let hot = null;
  function setHot(z) { if (z === hot) return; if (hot) { hot.el.classList.remove('hot'); hot.floor && hot.floor.material.color.set('#25211d'); } hot = z; if (z) { z.el.classList.add('hot'); z.floor && z.floor.material.color.set('#4a3f2f'); } }

  /* ---------- 指標操作 ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), tip = $('#tip');
  const ring = new THREE.Mesh(new THREE.RingGeometry(.22, .3, 32), new THREE.MeshBasicMaterial({ color: 0xf3d28c, transparent: true, opacity: .7 })); ring.rotation.x = -PI / 2; ring.visible = false; scene.add(ring);
  const zoneHits = [];
  function pick(x, y) {
    const r = R.domElement.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam);
    if (mode === 'overview') { const h = ray.intersectObjects(zoneHits)[0]; return h ? { zone: h.object.userData.zone } : null; }
    const h = ray.intersectObjects([...clickables, ...floors, ...walls], true)[0]; if (!h) return null;
    let o = h.object; while (o && !o.userData.kind) o = o.parent; return o ? { kind: o.userData.kind, obj: o, point: h.point } : null;
  }
  const cv = R.domElement; let drag = null;
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      if (mode === 'overview') { O.theta -= dx * .005; O.phi = Math.max(.2, Math.min(1.25, O.phi - dy * .004)); }
      else if (mode === 'inside' && !camTw) { V.yaw += dx * .0028; V.pitch = Math.max(-1.1, Math.min(1.1, V.pitch + dy * .0028)); }
      tip.style.opacity = 0; ring.visible = false; return;
    }
    if (mode === 'flying') return;
    const h = pick(e.clientX, e.clientY);
    if (mode === 'overview') { setHot(h ? h.zone : null); cv.style.cursor = h ? 'pointer' : 'grab'; return; }
    if (ring.visible || h?.kind === 'floor') invalidate();
    ring.visible = !!(h && h.kind === 'floor'); if (ring.visible) ring.position.set(h.point.x, .02, h.point.z);
    let label = '';
    if (h && h.kind === 'art') label = allArt[h.obj.userData.idx].title + '・點擊看介紹';
    else if (h && h.kind === 'custom') { const t = h.obj.userData.opts.tip; label = typeof t === 'function' ? t() : (t || ''); }
    cv.style.cursor = h && h.kind !== 'floor' ? 'pointer' : h ? 'crosshair' : 'grab';
    tip.textContent = label; tip.style.opacity = label ? 1 : 0; tip.style.transform = `translate(${e.clientX + 16}px,${e.clientY + 14}px)`;
  });
  cv.addEventListener('pointerup', e => {
    const d = drag; drag = null; if (!d) return;
    if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6 || performance.now() - d.t > 600 || mode === 'flying') return;
    const h = pick(e.clientX, e.clientY); if (!h) return;
    if (mode === 'overview') { setHot(null); pickZone(h.zone); return; }
    if (h.kind === 'art') focusArt(h.obj.userData.idx);
    else if (h.kind === 'custom') { tip.style.opacity = 0; h.obj.userData.opts.onClick?.(); invalidate(); }
    else if (h.kind === 'floor') { walkTo(h.point.x, h.point.z); }
  });
  cv.addEventListener('pointerleave', () => { tip.style.opacity = 0; if (ring.visible) invalidate(); ring.visible = false; if (mode === 'overview') setHot(null); });
  cv.addEventListener('wheel', e => { e.preventDefault(); if (mode === 'overview') O.r = Math.max(15, Math.min(160, O.r * (1 + e.deltaY * .001))); else if (mode === 'inside') V.fov = Math.max(28, Math.min(80, V.fov + e.deltaY * .03)); }, { passive: false });
  mapEl.addEventListener('click', e => {
    if (mode !== 'inside' || !cur) return; const a = e.target.closest('.art'); if (a) { focusArt(+a.dataset.i); return; }
    const pt = mapEl.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(mapEl.getScreenCTM().inverse());
    if (Math.abs(p.x) < cur.w / 2 && Math.abs(p.y) < cur.d / 2) { walkTo(cur.ox + p.x, cur.oz + p.y); }
  });
  const keys = {};
  addEventListener('keydown', e => { if (e.target.closest && e.target.closest('input,textarea')) return; if(zoom.open||catalog.open||!cover.hidden)return;if (e.key === 'Escape') closePanels(); keys[e.key.toLowerCase()] = true; });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  function keyMove(dt) {
    if (!cover.hidden || zoom.open || catalog.open || !$('#card').hidden || mode !== 'inside' || camTw || document.querySelector('.modal:not([hidden])')) return;
    const f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0), r = (keys.d ? 1 : 0) - (keys.a ? 1 : 0), turn = (keys.arrowleft ? 1 : 0) - (keys.arrowright ? 1 : 0);
    V.yaw += turn * dt * 1.15; if (!f && !r) return;
    const sy = Math.sin(V.yaw), cy = Math.cos(V.yaw), sp = 2.6 * dt;
    const n = V3(V.pos.x + (-sy * f + cy * r) * sp, 1.6, V.pos.z + (-cy * f - sy * r) * sp);
    if (clear(V.pos, n)) { V.pos.copy(n); }
  }

  /* ---------- 迴圈 ---------- */
  function resize() {
    // 限制高像素密度螢幕的繪製負擔，作品卡和放大圖不受影響。
    R.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3200000 / (innerWidth * innerHeight))));
    R.setSize(innerWidth, innerHeight);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); invalidate();
  }
  cv.addEventListener('webglcontextrestored', invalidate);
  addEventListener('resize', resize); resize();
  const tmp = V3(), lastPose = new THREE.Matrix4(), lastProjection = new THREE.Matrix4();
  let last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (camTw) {
      if (camTw.t0 == null) camTw.t0 = now;
      const r = Math.max(0, Math.min(1, (now - camTw.t0) / camTw.dur));
      camTw.fn(ease(r), r);
      if (r >= 1) { const d = camTw.done; camTw = null; d?.(); }
    }
    if(!cover.hidden||catalog.open||zoom.open||waitDialog.open||document.querySelector('#coverPreview[open]'))return;keyMove(dt);
    if (mode === 'overview') applyOverview(); else if (mode === 'inside') { applyView(); const z = zoneAt(V.pos); if (z) { setZone(z); if ($('#h1').textContent !== z.name) setUI(); } }
    frameFns.forEach(fn => fn(now, dt));
    if (!$('#card').hidden || document.querySelector('.modal:not([hidden])')) return;
    cam.updateMatrixWorld();
    if (!dirty && lastPose.equals(cam.matrixWorld) && lastProjection.equals(cam.projectionMatrix)) return;
    dirty = false;
    lastPose.copy(cam.matrixWorld);
    lastProjection.copy(cam.projectionMatrix);
    if (mode === 'overview') Z.forEach(z => { tmp.set(z.ox, 1.6, z.oz).project(cam); z.el.style.transform = `translate(${(tmp.x + 1) / 2 * innerWidth}px,${(1 - tmp.y) / 2 * innerHeight}px) translate(-50%,-50%)`; z.el.style.visibility = tmp.z < 1 ? 'visible' : 'hidden'; });
    if (mode === 'inside' && cur) me.setAttribute('transform', `translate(${(V.pos.x - cur.ox).toFixed(2)} ${(V.pos.z - cur.oz).toFixed(2)}) rotate(${(-V.yaw * 180 / PI).toFixed(1)})`);
    R.render(scene, cam);
  }

  /* ---------- 啟動 ---------- */
    // 展覽首頁、作品索引和細讀模式
  const space = Z.find(z=>z.id==='zone-2');
  const cover = $('#cover'), catalog = $('#catalog'), zoom = $('#zoom'), pane = $('#pane');
  const questions = {
    paris:'順著人物的視線看，誰在等帕里斯做決定？',
    milkmaid:'從左邊窗戶照進來的光，落在麵包和牛奶上有什麼不同？',
    swing:'先找找半空中的鞋子，再看左下角。誰也在看著這一幕？',
    pompadour:'禮服上的花朵、手中的書，你先看到了哪一樣？',
    horatii:'左邊伸直的手臂，和右邊低垂的身體，讓你感受到什麼？',
    odalisque:'當畫中的她回過頭，你還覺得只有自己在看嗎？'
  };
  let selectCover;
  function stopNavigation() {
    camTw = null;
    drag = null;
    setHot(null);
    ring.visible = false;
    tip.style.opacity = 0;
  }
  function resetOverview() {
    waiting = null;
    invalidate();
    stopNavigation();
    mode = 'overview';
    cur = null;
    O.theta = 0; O.phi = .24; O.r = overviewRadius;
    $('#home').hidden = false;
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    applyOverview();
    setUI();
  }
  function showCover() {
    resetOverview();
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    cover.hidden = false;
    selectCover?.(cover.dataset.zone);
    $('#nextSlide').focus({preventScroll:true});
  }
  function showMap() {
    history.replaceState(null, '', '#map');
    followLocation();
  }
  function openWork(i){
    catalog.close();
    if(cur!==allArt[i].zone || mode!=='inside'){
      enterZone(allArt[i].zone, { work: allArt[i], onArrival: () => focusArt(i) });
      return;
    }
    focusArt(i);
  }
  function tryOn(era){
    if(mode==='overview') return enterZone(space, { onArrival: () => tryOn(era) });
    closePanels();
    space.openMirror();if(era)$('#eras [data-era="'+era+'"]').click()
  }
  function followLocation() {
    const target = Z.find(z => z.ready && location.hash === '#' + z.id);
    if (!target && location.hash !== '#map') { showCover(); return; }
    resetOverview();
    cover.hidden = true;
    if (target) enterZone(target);
  }
  $('#home').onclick=showCover;
  $('#wear').onclick = () => {
    const era = allArt[cardI]?.costumeEra;
    if (era) tryOn(era);
  };
  $('#catClose').onclick=()=>catalog.close();
  $('#photo').onclick=()=>{
    Exhibit.showImage($('#zoomImg'), allArt[cardI].img);$('#zoomImg').alt=$('#ci').alt;
    pane.classList.remove('big');$('#scale').textContent='放大細節 ＋';zoom.showModal();
  };
  function magnify(e){
    const img=$('#zoomImg'), big=pane.classList.toggle('big');
    $('#scale').textContent=big?'回到全圖 －':'放大細節 ＋';
    if(big){
      const ratio=img.naturalWidth/img.naturalHeight;
      const w=Math.min(innerWidth,innerHeight*ratio),h=w/ratio;
      const x=e.target===img ? .5+(e.clientX-innerWidth/2)/w:.5;
      const y=e.target===img ? .5+(e.clientY-innerHeight/2)/h:.5;
      pane.style.setProperty('--zw',2.4*w+'px');
      pane.scrollTo(x*2.4*w-innerWidth/2,y*2.4*h-innerHeight/2);
    }
  }
  $('#scale').onclick=pane.onclick=magnify;$('#zoomClose').onclick=()=>zoom.close();
  function openCatalog(zone = null) {
    $('#catalogTitle').textContent = (zone ? zone.name : '全館') + '作品目錄';
    const grid = $('#grid');
    grid.replaceChildren();
    let previousZone;
    allArt.forEach((a, i) => {
      if (zone && a.zone !== zone) return;
      if (!zone && previousZone !== a.zone) {
        const heading = document.createElement('h3');
        heading.textContent = a.zone.name + '　' + a.zone.def.sub;
        grid.append(heading);
        previousZone = a.zone;
      }
      const tile = document.createElement('button');
      tile.dataset.art = a.id;
      tile.innerHTML = '<img alt=""><strong>' + esc(a.title) + '</strong><small>' +
        esc(a.artist) + '<span class="divider">　·　</span><span>' + esc(a.year) + '</span></small>';
      tile.querySelector('img').src = previews?.[a.img] || Exhibit.asset(a.img);
      tile.onclick = () => openWork(i);
      grid.append(tile);
    });
    if (zone && !grid.childElementCount) {
      const note = document.createElement('p');
      note.textContent = zone.name + '尚未收錄作品。';
      grid.append(note);
    }
    catalog.showModal();
    catalog.scrollTop = 0;
  }
  function prepareGallery(){
    selectCover = window.mountExhibitionCover({
      zones: Z,
      preload: loadZoneImages,
      enter(z) {
        if (!z.ready) return;
        enterZone(z, { zoomFrom: 'cover' });
      },
      openArt(id) {
        const i=allArt.findIndex(a=>a.id===id);
        if (i<0) return false;
        openWork(i);
        return true;
      },
      mirror: () => tryOn('rococo'),
      showMap
    });
    document.querySelectorAll('[data-catalog]').forEach(b => b.onclick = () => openCatalog());
  }
  document.addEventListener('keydown',e=>{
    if(zoom.open||catalog.open||!cover.hidden||!$('#mp')?.hidden)return;
    if(!$('#card').hidden){
      if(e.key==='ArrowRight')stepArt(1);if(e.key==='ArrowLeft')stepArt(-1);
    }
  });

  const zl = $('#zl');
  Z.forEach(z => {
    const b = document.createElement('button'); b.className = 'zb' + (z.ready ? ' ready' : '');
    b.innerHTML = `<b>${esc(z.name)}</b><span>${esc(z.ready ? (z.def.sub || '') : '籌備中')}</span>${z.ready ? '<i>點擊進入 →</i>' : ''}`;
    b.addEventListener('click', () => pickZone(z)); z.el = b; zl.appendChild(b);
    const hb = new THREE.Mesh(new THREE.BoxGeometry(z.w, .3, z.d), new THREE.MeshBasicMaterial({ visible: false })); hb.position.set(z.ox, .15, z.oz); hb.userData.zone = z; scene.add(hb); zoneHits.push(hb);
    z.group.position.set(z.ox, 0, z.oz); scene.add(z.group);
  });
  const text = LAYOUT.title + (LAYOUT.subtitle || '') + Z.map(z => z.name + (z.def ? (z.def.sub || '') + (z.def.fontText || '') + (z.def.art || []).map(a => a.title + a.artist + a.year + (a.tag || '')).join('') : '')).join('') + '籌備中點擊看介紹0123456789';
  const fontsReady = document.fonts ? Promise.race([Promise.all(['700 40px "Noto Serif TC"', '500 40px "Noto Serif TC"', '400 20px "Noto Sans TC"', '500 20px "Noto Sans TC"', '700 20px "Noto Sans TC"'].map(f => document.fonts.load(f, text))), new Promise(r => setTimeout(r, 3500))]).catch(() => {}) : Promise.resolve();
  const loadImg = (src, url = Exhibit.asset(src), priority = 'auto') => new Promise((resolve, reject) => {
    const im = new Image();
    im.fetchPriority = priority;
    const missing = () => reject(new Error('無法載入圖版 ' + src + '。請確認圖片檔案完整，離線版請重新執行 python build.py。'));
    im.onload = async () => {
      // 只縮小 GPU 貼圖。詳情、目錄及放大檢視仍會讀取原圖。
      const scale = Math.min(1, 1536 / Math.max(im.naturalWidth, im.naturalHeight));
      if (scale < 1 && window.createImageBitmap && R.capabilities.isWebGL2) {
        try {
          const bitmap = await createImageBitmap(im, {
            imageOrientation: 'flipY', resizeQuality: 'high',
            resizeWidth: Math.round(im.naturalWidth * scale), resizeHeight: Math.round(im.naturalHeight * scale)
          });
          resolve(bitmap); return;
        } catch { /* 舊版瀏覽器沿用原圖 */ }
      }
      resolve(im);
    };
    im.onerror = missing;
    if (location.protocol === 'file:' && !url.startsWith('data:image/')) return missing();
    im.src = url;
  });
  // 首頁與館內共用下載佇列。切區不重複請求已在傳輸的圖版。
  const inFlight = new Set();
  // 用進場鏡頭檢查畫面範圍與牆面遮擋，包含只露出部分的畫作。
  function visibleAtEntry(zone) {
    if (!previews) return [];
    const d = zone.def, s = d.views[d.start || Object.keys(d.views)[0]];
    const eye = W2(zone, s.x, s.z);
    const camera = new THREE.PerspectiveCamera(viewFov(60), cam.aspect, .05, 1200);
    camera.position.copy(eye);
    camera.lookAt(eye.clone().add(dirOf(s.yaw || 0, s.pitch || 0)));
    camera.updateMatrixWorld();
    const sight = new THREE.Raycaster();
    return (d.art || []).filter(a => {
      if (eye.clone().sub(a.center).dot(a.n) <= 0) return false;
      const point = a.center.clone().addScaledVector(a.n, .044);
      for (const t of [0, -.499, .499, -.25, .25]) {
        const target = point.clone().add(V3(a.n.z, 0, -a.n.x).multiplyScalar(t * a.w));
        const p = target.clone().project(camera);
        if (Math.abs(p.x) > 1 || Math.abs(p.y) > 1 || Math.abs(p.z) > 1) continue;
        sight.far = eye.distanceTo(target) - .01;
        sight.set(eye, target.sub(eye).normalize());
        if (!sight.intersectObjects(walls, false).length) return true;
      }
      return false;
    });
  }
  const waitDialog = $('#zoneWait');
  let queue = [], priorityZone, waiting = null, urgent = new Set();
  waitDialog.addEventListener('close', () => {
    if (waitDialog.open || !waiting) return;
    waiting = null;
    if (cur) loadZoneImages(cur);
    else if (location.hash !== '#map' && cover.hidden) showCover();
  });
  $('#retryZone').onclick = () => {
    if (waiting) { loadZoneImages(waiting.zone); checkEntry(); }
  };
  function checkEntry() {
    if (!waiting || !waitDialog.open) return;
    const {zone, resume, required: art} = waiting;
    const missing = art.filter(a => a.previewTexture);
    if (!missing.length) {
      waiting = null;
      waitDialog.close();
      resume();
      return;
    }
    const failed = missing.some(a => !inFlight.has(a) && !queue.includes(a));
    $('#retryZone').hidden = !failed;
    $('#zoneProgress').max = art.length;
    $('#zoneProgress').value = art.length - missing.length;
    $('#zoneStatus').textContent = failed ? '部分作品載入失敗，請重試' :
      zone.name + '　準備作品 ' + (art.length - missing.length) + ' / ' + art.length;
  }
  function loadZoneImages(zone) {
    if (!previews) return;
    priorityZone = zone;
    const next = route[(route.indexOf(zone) + 1) % route.length];
    urgent = new Set(waiting?.zone === zone ? waiting.required : visibleAtEntry(zone));
    const upcoming = new Set(visibleAtEntry(next));
    const rank = a => urgent.has(a) ? 0 : a.zone === zone ? 1 : upcoming.has(a) ? 2 : a.zone === next ? 3 : 4;
    queue = allArt.filter(a => a.previewTexture && !inFlight.has(a))
      .sort((a, b) => rank(a) - rank(b));
    pumpImages();
  }
  function pumpImages() {
    while (queue.length) {
      const foreground = urgent.has(queue[0]);
      const local = queue[0].zone === priorityZone;
      if (!foreground && (!cur || waiting)) return;
      // 先前展區的慢速請求不能佔用新入口的優先名額。
      if (foreground ? [...inFlight].filter(a => urgent.has(a)).length >= 3
                     : inFlight.size >= (local ? 2 : 1)) return;
      const a = queue.shift();
      inFlight.add(a);
      loadImg(a.img, Exhibit.asset(a.img), foreground ? 'high' : 'low').then(image => {
        a.previewTexture.image = image;
        a.previewTexture.needsUpdate = true;
        R.initTexture?.(a.previewTexture);
        delete a.previewTexture;
        invalidate();
      }).catch(() => {
        // 連線中斷時保留預覽，下一次進入展區時重試。
        console.warn('保留預覽圖', a.img);
      }).finally(() => {
        inFlight.delete(a);
        pumpImages();
        checkEntry();
      });
    }
  }
  const jobs = Z.filter(z => z.ready).map(z => Promise.all((z.def.art || []).map(a =>
    loadImg(a.img, previews?.[a.img] || Exhibit.asset(a.img)))));
  await Promise.all([Promise.all(jobs), fontsReady, coversReady]).then(([imgsPerZone]) => {
    let k = 0;
    Z.forEach(z => {
      if (!z.ready) { placeholder(z); return; }
      const d = z.def, H = d.height || 4.5, imgs = imgsPerZone[k++];
      z.wallM = M(d.wallColor || '#22382f');
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(z.w, z.d), d.floorColor ? M(d.floorColor) : M('#ffffff', { map: wood, roughness: .62 }));
      fl.rotation.x = -PI / 2; fl.userData.kind = 'floor'; z.group.add(fl); floors.push(fl);
      for(const [x,offsetZ,width,depth] of d.extensions || []){
        const landing=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),fl.material);
        landing.rotation.x=-PI/2;
        landing.position.set(x,0,offsetZ);
        landing.userData.kind='floor';
        floors.push(landing);
        z.group.add(landing);
        const ceiling=new THREE.Mesh(landing.geometry,M('#ebe5db'));
        ceiling.rotation.x=PI/2;
        ceiling.position.set(x,H,offsetZ);
        z.group.add(ceiling);
      }
      if (!d.floorColor) { const t = wood.clone(); t.needsUpdate = true; t.repeat.set(z.w / 3, z.d / 3); fl.material.map = t; }
      if (d.ceiling !== false) {
        const ce = new THREE.Mesh(new THREE.PlaneGeometry(z.w, z.d), M('#ebe5db')); ce.rotation.x = PI / 2; ce.position.y = H; z.group.add(ce);
        const long = z.d >= z.w, n = Math.max(1, Math.round((long ? z.w : z.d) / 6));
        for (let i = 0; i < n; i++) { const off = ((i + .5) / n - .5) * (long ? z.w : z.d); const s = new THREE.Mesh(new THREE.PlaneGeometry(long ? .28 : z.w * .85, long ? z.d * .85 : .28), new THREE.MeshBasicMaterial({ color: 0xfff6e6 })); s.rotation.x = PI / 2; s.position.set(long ? off : 0, H - .01, long ? 0 : off); z.group.add(s); }
      }
      (d.walls || []).forEach(w => addWall(z, w[0], w[1], w[2], w[3], w[4]));
      (d.portals || []).forEach(p => portals.push(V3(z.ox + p[0], 1.6, z.oz + p[1])));
      (d.art || []).forEach((a, i) => buildArt(z, a, i, imgs[i]));
      if (d.build) d.build(makeCtx(z));
    });
    scene.updateMatrixWorld(true);
    prepareGallery();
    if (location.hash) followLocation(); else setUI();
    // 在首頁顯示時先處理首個全館畫面，避免按下「走進展廳」才編譯材質、上傳貼圖。
    if (!cover.hidden) {
      applyOverview();
      frameFns.forEach(fn => fn(performance.now(), 0));
      R.render(scene, cam);
    }
    requestAnimationFrame(loop);
    const ld = $('#loader'); ld.style.opacity = 0; setTimeout(() => ld.remove(), 700);
  });
  addEventListener('hashchange', followLocation);
}
})();
